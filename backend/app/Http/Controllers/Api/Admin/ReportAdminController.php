<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $period = $request->query('period', 'daily');
        if (! in_array($period, ['daily', 'monthly', 'quarterly'], true)) {
            $period = 'daily';
        }

        $end = Carbon::today()->endOfDay();
        $start = match ($period) {
            'monthly' => Carbon::today()->subDays(29)->startOfDay(),
            'quarterly' => Carbon::today()->subMonths(3)->addDay()->startOfDay(),
            default => Carbon::today()->subDays(6)->startOfDay(),
        };

        $groupFormat = match ($period) {
            'monthly' => '%Y-%m-%d',
            'quarterly' => '%Y-%m',
            default => '%Y-%m-%d',
        };

        $driver = DB::connection()->getDriverName();
        $dateExpr = $driver === 'sqlite'
            ? "strftime('{$groupFormat}', created_at)"
            : "DATE_FORMAT(created_at, '{$groupFormat}')";

        $rows = Booking::query()
            ->whereBetween('created_at', [$start, $end])
            ->selectRaw("{$dateExpr} as label")
            ->selectRaw('COUNT(*) as total')
            ->selectRaw("SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved")
            ->selectRaw("SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending")
            ->selectRaw("SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected")
            ->groupBy('label')
            ->orderBy('label')
            ->get();

        $labels = $this->buildLabels($period, $start, $end);
        $byLabel = $rows->keyBy('label');

        $chart = [];
        foreach ($labels as $label) {
            $row = $byLabel->get($label);
            $chart[] = [
                'label' => $this->formatLabel($period, $label),
                'total' => (int) ($row->total ?? 0),
                'approved' => (int) ($row->approved ?? 0),
                'pending' => (int) ($row->pending ?? 0),
                'rejected' => (int) ($row->rejected ?? 0),
            ];
        }

        $summary = [
            'total' => Booking::whereBetween('created_at', [$start, $end])->count(),
            'approved' => Booking::whereBetween('created_at', [$start, $end])->where('status', 'approved')->count(),
            'pending' => Booking::whereBetween('created_at', [$start, $end])->where('status', 'pending')->count(),
            'rejected' => Booking::whereBetween('created_at', [$start, $end])->where('status', 'rejected')->count(),
        ];

        $recent = Booking::with(['user:id,name,email', 'destination:id,name'])
            ->whereBetween('created_at', [$start, $end])
            ->orderByDesc('created_at')
            ->limit(50)
            ->get();

        return response()->json([
            'period' => $period,
            'range' => [
                'start' => $start->toDateString(),
                'end' => $end->toDateString(),
            ],
            'summary' => $summary,
            'chart' => $chart,
            'bookings' => $recent,
        ]);
    }

    /** @return list<string> */
    private function buildLabels(string $period, Carbon $start, Carbon $end): array
    {
        $labels = [];
        $cursor = $start->copy();

        if ($period === 'quarterly') {
            while ($cursor <= $end) {
                $labels[] = $cursor->format('Y-m');
                $cursor->addMonth();
            }

            return $labels;
        }

        while ($cursor <= $end) {
            $labels[] = $cursor->format('Y-m-d');
            $cursor->addDay();
        }

        return $labels;
    }

    private function formatLabel(string $period, string $label): string
    {
        if ($period === 'quarterly') {
            $parts = explode('-', $label);

            return ($parts[1] ?? '') . '/' . substr($parts[0] ?? '', 2);
        }

        return Carbon::parse($label)->format('d M');
    }
}
