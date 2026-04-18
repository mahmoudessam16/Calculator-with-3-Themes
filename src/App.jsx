import { useEffect, useState } from "react";
import Header from "./components/Header";
import { getButtonClasses } from "./utils/helper";

const keys = [
  { key: "7", type: "neutral" },
  { key: "8", type: "neutral" },
  { key: "9", type: "neutral" },
  { key: "DEL", type: "primary" },

  { key: "4", type: "neutral" },
  { key: "5", type: "neutral" },
  { key: "6", type: "neutral" },
  { key: "+", type: "neutral" },

  { key: "1", type: "neutral" },
  { key: "2", type: "neutral" },
  { key: "3", type: "neutral" },
  { key: "-", type: "neutral" },

  { key: ".", type: "neutral" },
  { key: "0", type: "neutral" },
  { key: "/", type: "neutral" },
  { key: "x", type: "neutral" },

  { key: "RESET", type: "primary", spanTwo: true },
  { key: "=", type: "accent", spanTwo: true },
];

const operators = ["+", "-", "x", "/"];

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("calculator-theme") || "1",
  );
  const [calculations, setCalculations] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("calculator-theme", theme);
  }, [theme]);

  const isOperator = (value) => operators.includes(value);

  const getLastChar = (value) => value[value.length - 1];

  const handleDelete = () => {
    setCalculations((prev) => prev.slice(0, -1));
  };

  const handleReset = () => {
    setCalculations("");
  };

  const handleEqual = () => {
    if (!calculations) return;

    const lastChar = getLastChar(calculations);

    if (isOperator(lastChar) || lastChar === ".") return;

    try {
      const formattedExpression = calculations.replace(/x/g, "*");
      const result = eval(formattedExpression);

      if (!Number.isFinite(result)) {
        setCalculations("Error");
        return;
      }

      setCalculations(String(result));
    } catch {
      setCalculations("Error");
    }
  };

  const handleOperator = (operator) => {
    if (!calculations) return;

    const lastChar = getLastChar(calculations);

    if (isOperator(lastChar)) {
      setCalculations((prev) => prev.slice(0, -1) + operator);
      return;
    }

    if (lastChar === ".") return;

    setCalculations((prev) => prev + operator);
  };

  const handleDecimal = () => {
    if (calculations === "" || isOperator(getLastChar(calculations))) {
      setCalculations((prev) => prev + "0.");
      return;
    }

    const parts = calculations.split(/[+\-x/]/);
    const currentPart = parts[parts.length - 1];

    if (currentPart.includes(".")) return;

    setCalculations((prev) => prev + ".");
  };

  const handleNumber = (value) => {
    if (calculations === "Error") {
      setCalculations(value);
      return;
    }

    setCalculations((prev) => prev + value);
  };

  const getFontSize = (value) => {
    const length = value.length;

    if (length <= 10) return "text-6xl";
    if (length <= 15) return "text-5xl";
    if (length <= 20) return "text-4xl";
    if (length <= 25) return "text-3xl";
    return "text-2xl";
  };

  const handleButtonClick = (value) => {
    if (value === "RESET") {
      handleReset();
      return;
    }

    if (value === "DEL") {
      handleDelete();
      return;
    }

    if (value === "=") {
      handleEqual();
      return;
    }

    if (value === ".") {
      handleDecimal();
      return;
    }

    if (isOperator(value)) {
      if (calculations === "Error") return;
      handleOperator(value);
      return;
    }

    handleNumber(value);
  };

  return (
    <main className="min-h-screen bg-(--bg-main) transition-colors duration-300">
      <section className="max-w-135 mx-auto px-6 pt-8 md:pt-15">
        <Header theme={theme} setTheme={setTheme} />

        <article className="bg-(--bg-screen) mb-6 mt-8 py-7 px-6 md:py-9 md:px-8 rounded-xl text-(--text-main) flex justify-end items-center min-h-22 md:min-h-32 overflow-hidden">
          <p
            className={`
                ${getFontSize(calculations || "0")}
                font-bold
                tracking-[-1px]
                leading-none
                transition-all
                duration-200
              `}
          >
            {calculations || "0"}
          </p>
        </article>

        <article className="bg-(--bg-keypad) p-6 md:p-8 rounded-xl grid grid-cols-4 gap-4 md:gap-6">
          {keys.map((item) => (
            <button
              key={item.key}
              className={getButtonClasses(item)}
              onClick={() => handleButtonClick(item.key)}
            >
              {item.key}
            </button>
          ))}
        </article>
      </section>
    </main>
  );
}

export default App;
