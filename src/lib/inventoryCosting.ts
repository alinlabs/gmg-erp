import { InventoryTransaction, CostingMethod } from "../types";

export interface CostLayer {
  id: string;
  qty: number;
  remainingQty: number;
  unitCost: number;
  date: string;
  expiryDate?: string;
}

export function calculateInventoryValuation(
  transactions: InventoryTransaction[],
  method: CostingMethod
): { totalValue: number; layers: CostLayer[]; averageCost: number } {
  // Sort transactions by date ascending
  const sortedTx = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (method === "AVERAGE") {
    let currentQty = 0;
    let totalCost = 0;

    for (const tx of sortedTx) {
      if (tx.type === "inbound") {
        currentQty += tx.qty;
        totalCost += tx.qty * tx.unitCost;
      } else if (tx.type === "outbound") {
        const avgCost = currentQty > 0 ? totalCost / currentQty : 0;
        currentQty -= tx.qty;
        totalCost -= tx.qty * avgCost;
      }
    }
    
    // Protect against floating point weirdness or negative values
    if (currentQty <= 0) return { totalValue: 0, layers: [], averageCost: 0 };
    
    const averageCost = totalCost / currentQty;
    return {
      totalValue: totalCost,
      layers: [{ id: "avg", qty: currentQty, remainingQty: currentQty, unitCost: averageCost, date: new Date().toISOString() }],
      averageCost
    };
  }

  // FIFO, LIFO, or FEFO
  let layers: CostLayer[] = [];

  for (const tx of sortedTx) {
    if (tx.type === "inbound") {
      layers.push({
        id: tx.id,
        qty: tx.qty,
        remainingQty: tx.qty,
        unitCost: tx.unitCost,
        date: tx.date,
        expiryDate: tx.expiryDate,
      });
    } else if (tx.type === "outbound") {
      let qtyToFulfill = tx.qty;

      while (qtyToFulfill > 0 && layers.length > 0) {
        let layerIndex = 0;

        if (method === "FIFO") {
          layerIndex = 0;
        } else if (method === "LIFO") {
          layerIndex = layers.length - 1;
        } else if (method === "FEFO") {
          // Find the layer with the earliest expiryDate
          let earliestIndex = 0;
          for (let i = 1; i < layers.length; i++) {
            const currentExpiry = layers[i].expiryDate ? new Date(layers[i].expiryDate!).getTime() : Infinity;
            const earliestExpiry = layers[earliestIndex].expiryDate ? new Date(layers[earliestIndex].expiryDate!).getTime() : Infinity;
            if (currentExpiry < earliestExpiry) {
              earliestIndex = i;
            } else if (currentExpiry === earliestExpiry) {
              // Tie-breaker: oldest date (FIFO)
              if (new Date(layers[i].date).getTime() < new Date(layers[earliestIndex].date).getTime()) {
                earliestIndex = i;
              }
            }
          }
          layerIndex = earliestIndex;
        }

        const currentLayer = layers[layerIndex];

        if (currentLayer.remainingQty <= qtyToFulfill) {
          // Consume the entire layer
          qtyToFulfill -= currentLayer.remainingQty;
          layers.splice(layerIndex, 1);
        } else {
          // Consume part of the layer
          currentLayer.remainingQty -= qtyToFulfill;
          qtyToFulfill = 0;
        }
      }
    }
  }

  const totalValue = layers.reduce((acc, layer) => acc + (layer.remainingQty * layer.unitCost), 0);
  const totalQty = layers.reduce((acc, layer) => acc + layer.remainingQty, 0);
  const averageCost = totalQty > 0 ? totalValue / totalQty : 0;

  return { totalValue, layers, averageCost };
}
