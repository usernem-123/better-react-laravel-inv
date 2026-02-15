<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\StocksModel;

class StocksController extends Controller
{
    /**
     * Fetch all stocks
     */
    public function fetchStock()
    {
        $s = StocksModel::all();
        return response()->json($s);
    }

    /**
     * Add a new stock
     */
    public function addStock(Request $request)
    {
        // Validate input
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1'
        ]);

        try {
            // Create new stock
            $stock = StocksModel::create([
                'name' => $validated['name'],
                'quantity' => $validated['quantity']
            ]);

            // Return the created stock with 201 status
            return response()->json($stock, 201);
        } catch (\Exception $e) {
            // Return error response
            return response()->json([
                'error' => 'Failed to add stock',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a stock
     */
    public function updateStock(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'quantity' => 'sometimes|integer|min:1'
        ]);

        try {
            $stock = StocksModel::findOrFail($id);
            $stock->update($validated);

            return response()->json($stock);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'error' => 'Stock not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to update stock',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a stock
     */
    public function deleteStock($id)
    {
        try {
            $stock = StocksModel::findOrFail($id);
            $stock->delete();

            return response()->json([
                'message' => 'Stock deleted successfully'
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'error' => 'Stock not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to delete stock',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}