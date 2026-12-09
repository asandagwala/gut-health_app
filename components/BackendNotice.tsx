// Shown instead of a feature when the Convex backend isn't connected yet.
export function BackendNotice({ feature }: { feature: string }) {
  return (
    <div className="rounded-[1.5rem] bg-oat p-8 text-center">
      <p className="display text-[1.5rem]">{feature} is almost ready.</p>
      <p className="mx-auto mt-2 max-w-md text-cocoa-soft">
        It needs our backend to be connected. Everything else in the app already works.
      </p>
    </div>
  );
}
