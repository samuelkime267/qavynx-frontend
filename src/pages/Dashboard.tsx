import { Button, Cashflow, QuickLog, StatusCard } from "@/components";
import { NavLink } from "react-router-dom";
import { useGetTransactions } from "@/features/transaction/utils";
import {
  TransactionList,
  TransactionTable,
} from "@/features/transaction/components";

export default function Dashboard() {
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetTransactions({
    count: 10,
  });

  return (
    <main className="w-full p-4 relative">
      <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 relative">
        <QuickLog />
        <StatusCard type="balance" />
        <StatusCard type="income" />
        <StatusCard type="expense" />
        <Cashflow />
        <div className="md:col-span-2 lg:col-span-4 border border-bor rounded-xl p-4 flex flex-col gap-6">
          {!isPending && (
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-pri text-2xl font-medium capitalize">
                Recent Transactions
              </h1>

              <NavLink to="/transactions">
                <Button
                  btnType="accent"
                  className="flex items-center justify-center gap-2 text-xs text-nowrap"
                >
                  See all
                </Button>
              </NavLink>
            </div>
          )}

          <div className="hidden md:block">
            <TransactionTable
              data={data}
              isLoading={isPending}
              isError={isError}
              errorMessage={error?.message}
              onRetry={() => refetch()}
              isRetrying={isFetching}
            />
          </div>

          <TransactionList
            data={data}
            isLoading={isPending}
            isError={isError}
            errorMessage={error?.message}
            onRetry={() => refetch()}
            isRetrying={isFetching}
          />
        </div>
      </div>
    </main>
  );
}
