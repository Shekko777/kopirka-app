import React from "react";

import Modal from "shared/ui/Modal/Modal";
import { PlusIcon } from "shared/ui/icons";
import useMacros from "entities/macro/model/useMacros";
import MacrosItem from "entities/macro/ui/MacrosItem";
import MacrosEmpty from "./MacrosEmpty";
import MacrosForm from "features/add-macro/MacrosForm";
import "./MacrosPage.css";

export default function MacrosPage() {
  // Данные и операции над ними приходят из хука
  const { macros, addMacros, deleteMacros, fillWithDemo } = useMacros();
  // А здесь остаётся только состояние интерфейса: открыта ли форма
  const [isFormOpened, setIsFormOpened] = React.useState(false);

  const closeForm = React.useCallback(() => setIsFormOpened(false), []);

  function handleAddMacros(newMacros) {
    addMacros(newMacros);
    closeForm();
  }

  return (
    <section className="macros">
      <div className="macros-top">
        <h2 className="macros__title">Макросы</h2>
        <button
          className="macros__add"
          type="button"
          aria-label="Добавить макрос"
          onClick={() => setIsFormOpened(true)}
        >
          <PlusIcon />
        </button>
      </div>

      {/*
        Пустой экран показываем по самим данным. Раньше для этого был
        отдельный флаг info, который приходилось держать в согласии со списком
        руками — то есть два источника правды об одном и том же.
      */}
      {macros.length === 0 ? (
        <MacrosEmpty onGenerate={fillWithDemo} />
      ) : (
        <ul className="macros__list">
          {macros.map(({ id, title, text }) => (
            <MacrosItem key={id} id={id} title={title} text={text} onDelete={deleteMacros} />
          ))}
        </ul>
      )}

      <Modal opened={isFormOpened} title="Новый макрос" onClose={closeForm}>
        <MacrosForm onSubmit={handleAddMacros} />
      </Modal>
    </section>
  );
}
