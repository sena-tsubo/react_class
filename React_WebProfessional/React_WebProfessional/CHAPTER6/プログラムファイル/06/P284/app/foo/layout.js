import Link from "next/link";

const Layout = ({ children }) => {
  return (
    <>
      <nav>
        <Link href="/foo">
          foo
        </Link>
        /
        <Link href="/foo/bar">
          bar
        </Link>
      </nav>
      {children}
    </>
  );
};

export default Layout;
