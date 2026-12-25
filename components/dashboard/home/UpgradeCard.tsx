export default function UpgradeCard() {
  return (
    <aside className="flex flex-col justify-between rounded-[24px] bg-gradient-to-br from-[#F7F9F4] via-[#C6EFB2] to-[#9BE37F] p-6">
      <div>
        <span className="inline-block rounded-full bg-[#0B1D0B] px-3 py-1 text-[11px] font-medium text-[#FEF4EC]">
          New
        </span>

        <h2 className="mt-6 text-base leading-snug font-semibold text-[#0B1D0B]">
          We have added new plan options to run your store
        </h2>

        <p className="mt-3 text-xs leading-relaxed text-[#0B1D0B]/70">
          Expired batches are flagged so staff can pull them off the shelf, and
          upcoming batches can be discounted early.
        </p>
      </div>

      <button
        type="button"
        className="mt-8 w-full rounded-lg bg-[#0B1D0B] py-3 text-sm font-medium text-[#FEF4EC] hover:opacity-90"
      >
        Upgrade Plan
      </button>
    </aside>
  );
}
