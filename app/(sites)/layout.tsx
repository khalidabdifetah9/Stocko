import NavContent from "@/components/shared/nav";
import FooterContent from "@/components/shared/footer";

const Layout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <NavContent />
      {children}
      <FooterContent />
    </>
  );
};

export default Layout;
