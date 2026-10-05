import Header from "../_components/Header";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="flex-1 ">
        <main>{children}</main>
      </div>
    </>
  );
}
