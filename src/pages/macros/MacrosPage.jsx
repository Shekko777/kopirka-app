import { useState, useCallback } from "react";
import Modal from "shared/ui/Modal/Modal";
import { PlusIcon } from "shared/ui/icons";
import useMacros from "entities/macro/model/useMacros";
import MacrosItem from "entities/macro/ui/MacrosItem";
import MacrosEmpty from "./MacrosEmpty";
import MacrosForm from "features/add-macro/MacrosForm";
import "./MacrosPage.css";

export default function MacrosPage() {
  const { macros, addMacros, deleteMacros, updateMacros, fillWithDemo } = useMacros();
  const [macro, setMacro] = useState(undefined);

  const isFormOpened = macro !== undefined;

  const closeForm = useCallback(() => setMacro(undefined), []);

  function handleSubmit(macroItem) {
    if(macro) {
      updateMacros(macroItem)
    } else {
      addMacros(macroItem);
    }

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
          onClick={() => setMacro(null)}
        >
          <PlusIcon />
        </button>
      </div>

      {macros.length === 0 ? (
        <MacrosEmpty onGenerateTestMacros={fillWithDemo} />
      ) : (
        <ul className="macros__list">
          {macros.map(({ id, title, text }) => (
            <MacrosItem key={id} id={id} title={title} text={text} onDelete={deleteMacros} onEdit={() => setMacro({id, title, text})} />
          ))}
        </ul>
      )}

      <Modal opened={isFormOpened} title="Новый макрос" onClose={closeForm}>
        <MacrosForm onSubmit={handleSubmit} macro={macro} />
      </Modal>
    </section>
  );
}
