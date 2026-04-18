const themes = ["1", "2", "3"];

const Header = ({ theme, setTheme }) => {
  const getTogglePosition = () => {
    if (theme === "1") return "left-[5px]";
    if (theme === "2") return "left-1/2 -translate-x-1/2 -translate-y-1/2";
    return "right-[5px]";
  };

  return (
    <header className="w-full flex items-end justify-between gap-6">
      <h1 className="text-(--text-main) text-[2rem] leading-none font-bold tracking-[-1px]">
        calc
      </h1>

      <div className="flex items-end gap-6">
        <p className="text-(--text-main) text-xs font-bold tracking-[1px] mb-1">
          THEME
        </p>

        <div className="flex flex-col items-center gap-1">
          <div className="w-full px-2 flex items-center justify-between text-(--text-main) text-sm font-bold leading-none">
            {themes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTheme(item)}
                className="w-4 text-center cursor-pointer"
                aria-label={`Switch to theme ${item}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="relative w-18 h-6.5 rounded-full bg-(--bg-keypad) px-1.25 flex items-center">
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-(--key-accent) transition-all duration-300 ${getTogglePosition()}`}
            />

            <div className="relative z-10 w-full flex justify-between">
              {themes.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTheme(item)}
                  className="w-4 h-4 cursor-pointer"
                  aria-label={`Switch to theme ${item}`}
                  aria-pressed={theme === item}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
