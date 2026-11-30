import InfoScreen from "shared/ui/InfoScreen/InfoScreen";

export default function MacrosEmpty({ onGenerateTestMacros }) {
  return (
    <InfoScreen
      title="Похоже, здесь пока пусто…"
      text="Пора добавить немного магии с первыми макросами! ✨"
    >
      <button className="macros-empty__button" type="button" onClick={onGenerateTestMacros}>
        Сгенерировать макросы
      </button>
    </InfoScreen>
  );
}
