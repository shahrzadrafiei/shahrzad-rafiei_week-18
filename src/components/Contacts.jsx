import { Formik, Form } from "formik";
import ContactsList from "./ContactsList";
import FormField from "./FormField";
import Modal from "./Modal";
import Toast from "./Toast";
import inputs from "../constants/inputs";
import contactSchema from "../validation/contactSchema";
import { useContacts } from "../context/ContactsContext";

import styles from "./Contacts.module.css";

function Contacts() {
  const {
    contact,
    formResetKey,
    editingId,
    requestConfirmation,
    cancelEditHandler,
    modal,
    cancelModalHandler,
    confirmHandler,
    modalInfo,
    message,
    setMessage,
  } = useContacts();

  return (
    <div className={styles.container}>
      <Formik
        key={formResetKey}
        initialValues={contact}
        validationSchema={contactSchema}
        onSubmit={requestConfirmation}
        enableReinitialize
      >
        <Form className={styles.form}>
          {inputs.map((input) => (
            <FormField
              key={input.name}
              name={input.name}
              type={input.type}
              placeholder={input.placeholder}
            />
          ))}

          <button type="submit">
            {editingId ? "اعمال تغییرات" : "افزودن مخاطب"}
          </button>

          {editingId && (
            <button
              type="button"
              className={styles.cancel}
              onClick={cancelEditHandler}
            >
              انصراف
            </button>
          )}
        </Form>
      </Formik>

      <ContactsList />

      {modal && (
        <Modal
          confirmText={modalInfo[modal.type].confirmText}
          danger={modalInfo[modal.type].danger}
          onConfirm={confirmHandler}
          onCancel={cancelModalHandler}
        >
          <p>{modalInfo[modal.type].text}</p>
        </Modal>
      )}

      <Toast message={message} onClose={() => setMessage("")} />
    </div>
  );
}

export default Contacts;
