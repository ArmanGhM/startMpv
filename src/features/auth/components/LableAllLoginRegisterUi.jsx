export default function LabelAllLoginRegisterUi({ htmlFor, text }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 transition-colors duration-300"
    >
      {text}
    </label>
  );
}