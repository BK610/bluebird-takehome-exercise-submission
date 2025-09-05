export default function Header(): React.ReactElement {
  return (
    <section className="h-16 flex justify-between items-center px-4 py-2 mx-4 my-2 rounded-lg bg-neutral-50 outline-1 outline-neutral-100 shadow-sm">
      <a
        className="hover:underline font-bold"
        href={"https://www.bluebirdkids.com/"}
        target="_blank"
      >
        Bluebird Kids Health
      </a>
    </section>
  );
}
