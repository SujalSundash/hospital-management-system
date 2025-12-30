import { NavLinks } from "./Navlinks";

const ResponsiveMenu = ({ showMenu }: { showMenu: boolean }) => {
  return (
    <div
      role="navigation"
      className={`
        ${showMenu ? "left-0" : "-left-full"}
        fixed top-18 z-50 flex flex-col justify-start h-80
        w-50 sm:w-[60%] bg-sky-300
        px-6 py-12 text-dark transition-all duration-300 ease-in-out md:hidden
        overflow-y-auto
      `
    }
    >
      
      <ul className="space-y-6">
        {NavLinks.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              className="block  font-semibold capitalize text-lg hover:text-blue-600 transition duration-200"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <p className="text-sm text-gray-600 justify-center dark:text-gray-400">
          Made with ❤️ by Sujal
        </p>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
