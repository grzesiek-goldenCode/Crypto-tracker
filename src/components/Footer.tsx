export default function Footer() {
  return (
    <div className="flex flex-col justify-start m-10">
      <a href="https://www.coingecko.com/en/api" className="inline-block m-6">
        <img
          src="./src/assets/image.png"
          alt="Coingecko API logo"
          className="max-w-[400px] h-auto block"
        />
      </a>
    </div>
  );
}
