export default function DarkModeToggle() {
  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleDark}
      className="z-50 fixed bottom-4 right-4 bg-gray-200 dark:bg-gray-700 dark:text-white text-sm px-3 py-1 rounded shadow hover:bg-gray-300 dark:hover:bg-gray-600 transition"
    >
      🌓 Toggle Dark
    </button>
  );
}
