import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-12 w-3/4 sm:w-1/2 mb-4" />
            <div className="flex items-center gap-4 mt-2 mb-8">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-8 w-16" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Skeleton className="aspect-video w-full rounded-lg" />
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-48" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-5/6" />
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="space-y-4 p-6 rounded-lg bg-card">
                        <Skeleton className="h-64 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
