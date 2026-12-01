interface ButtonProps {
  action: () => void;
  nomeButtonConfirma: string;
  nomeButtonCancela: string;
}

export default function Buttons({ action, nomeButtonCancela, nomeButtonConfirma }: ButtonProps) {
  return (
    <div className="justify-between flex flex-column mt-4">
      <button
        type="submit"
        className="bg-blue-500 text-white font-bold text-xl rounded-xl p-1 cursor-pointer"
      >
        {nomeButtonConfirma}
      </button>

      <button
        onClick={action}
        className="bg-white text-red-700 font-bold text-xl rounded-xl border border-red-700 p-1 cursor-pointer"
      >
        {nomeButtonCancela}
      </button>
    </div>
  );
}
