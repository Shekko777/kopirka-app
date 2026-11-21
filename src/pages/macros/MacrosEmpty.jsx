import InfoScreen from "shared/ui/InfoScreen/InfoScreen";

/*
  Раньше эта разметка лежала прямо в MacrosPage внутри тернарного оператора.
  Вынесена отдельно, чтобы в MacrosPage было видно структуру страницы,
  а не двадцать строк текста заглушки.
*/
export default function MacrosEmpty({ onGenerate }) {
  return (
    <InfoScreen
      title="Похоже, здесь пока пусто…"
      text="Пора добавить немного магии с первыми макросами! ✨"
    >
      <button className="macros-empty__button" type="button" onClick={onGenerate}>
        Сгенерировать макросы
      </button>
    </InfoScreen>
  );
}
