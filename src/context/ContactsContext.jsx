import { createContext, useContext, useState, useEffect } from "react";

const ContactsContext = createContext(null);

const emptyContact = {
  id: "",
  fullName: "",
  email: "",
  job: "",
  phone: "",
};

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("http://localhost:3001/contacts");

        if (!response.ok) {
          throw new Error("دریافت مخاطب‌ها با مشکل مواجه شد.");
        }

        const data = await response.json();
        setContacts(data);
      } catch (error) {
        console.error("Fetch Contacts Error:", error);
      }
    };

    fetchContacts();
  }, []);

  const [contact, setContact] = useState(emptyContact);
  const [formResetKey, setFormResetKey] = useState(0);
  const [pendingContact, setPendingContact] = useState(null);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [modal, setModal] = useState(null);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const requestConfirmation = (values) => {
    setPendingContact(values);
    setModal({ type: editingId ? "edit" : "add" });
  };

  const editHandler = (id) => {
    const contactToEdit = contacts.find((item) => item.id === id);
    if (!contactToEdit) return;

    setContact({ ...contactToEdit });
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditHandler = () => {
    setContact({ ...emptyContact });
    setEditingId(null);
    setPendingContact(null);
    setFormResetKey((currentKey) => currentKey + 1);
  };

  const deleteHandler = (id) => {
    setModal({ type: "delete", id });
  };

  const cancelModalHandler = () => {
    setModal(null);
    setPendingContact(null);
  };

  const searchHandler = (event) => {
    setSearch(event.target.value);
    setSelectedIds([]);
  };

  const filteredContacts = contacts.filter((item) => {
    const text = `${item.fullName} ${item.email}`.toLowerCase();
    return text.includes(search.trim().toLowerCase());
  });

  const toggleSelectMode = () => {
    setSelectMode((currentMode) => !currentMode);
    setSelectedIds([]);
  };

  const selectHandler = (id) => {
    setSelectedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((selectedId) => selectedId !== id)
        : [...currentIds, id],
    );
  };

  const selectAllHandler = () => {
    const ids = filteredContacts.map((item) => item.id);
    const allSelected = ids.every((id) => selectedIds.includes(id));
    setSelectedIds(allSelected ? [] : ids);
  };

  const deleteSelectedHandler = () => {
    setModal({ type: "deleteSelected" });
  };

  const addContact = async (contactData) => {
    try {
      const { id, ...newContactData } = contactData;

      const response = await fetch("http://localhost:3001/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newContactData),
      });

      if (!response.ok) {
        const errorDetails = await response.text();
        throw new Error(`خطای سرور: ${response.status} - ${errorDetails}`);
      }

      const newContact = await response.json();
      setContacts((currentContacts) => [...currentContacts, newContact]);
      showMessage("مخاطب با موفقیت اضافه شد.");
      return true;
    } catch (error) {
      console.error("Add Contact Error:", error);
      showMessage("افزودن مخاطب با خطا مواجه شد.");
      return false;
    }
  };

  const saveContact = async (contactData) => {
    try {
      const response = await fetch(
        `http://localhost:3001/contacts/${editingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactData),
        },
      );

      if (!response.ok) {
        throw new Error("ویرایش مخاطب ناموفق بود.");
      }

      const updatedContact = await response.json();
      setContacts((currentContacts) =>
        currentContacts.map((item) =>
          item.id === editingId ? updatedContact : item,
        ),
      );
      showMessage("مخاطب با موفقیت ویرایش شد.");
      return true;
    } catch (error) {
      console.error("Edit Contact Error:", error);
      showMessage("ویرایش مخاطب با خطا مواجه شد.");
      return false;
    }
  };

  const deleteContacts = async (ids) => {
    const responses = await Promise.all(
      ids.map((id) =>
        fetch(`http://localhost:3001/contacts/${id}`, {
          method: "DELETE",
        }),
      ),
    );

    if (responses.some((response) => !response.ok)) {
      throw new Error("حذف مخاطب از سرور ناموفق بود.");
    }

    setContacts((currentContacts) =>
      currentContacts.filter((item) => !ids.includes(item.id)),
    );

    if (ids.includes(editingId)) {
      cancelEditHandler();
    }
  };

  const confirmHandler = async () => {
    if (!modal) return;

    if (modal.type === "add") {
      if (!pendingContact) return;

      const success = await addContact(pendingContact);
      if (!success) return;

      setContact({ ...emptyContact });
      setFormResetKey((currentKey) => currentKey + 1);
      setPendingContact(null);
    }

    if (modal.type === "edit") {
      if (!pendingContact) return;

      const success = await saveContact(pendingContact);
      if (!success) return;

      setContact({ ...emptyContact });
      setEditingId(null);
      setFormResetKey((currentKey) => currentKey + 1);
      setPendingContact(null);
    }

    if (modal.type === "delete") {
      try {
        await deleteContacts([modal.id]);
        showMessage("مخاطب با موفقیت حذف شد.");
      } catch (error) {
        console.error("Delete Contact Error:", error);
        showMessage("حذف مخاطب با خطا مواجه شد.");
        return;
      }
    }

    if (modal.type === "deleteSelected") {
      try {
        await deleteContacts(selectedIds);
        showMessage(`${selectedIds.length} مخاطب با موفقیت حذف شد.`);
        setSelectedIds([]);
        setSelectMode(false);
      } catch (error) {
        console.error("Delete Contacts Error:", error);
        showMessage("حذف مخاطب‌ها با خطا مواجه شد.");
        return;
      }
    }

    setModal(null);
  };

  const modalInfo = {
    add: {
      text: "آیا از افزودن این مخاطب مطمئن هستید؟",
      confirmText: "افزودن",
      danger: false,
    },
    edit: {
      text: "آیا از اعمال تغییرات مطمئن هستید؟",
      confirmText: "اعمال",
      danger: false,
    },
    delete: {
      text: "آیا از حذف این مخاطب مطمئن هستید؟",
      confirmText: "حذف",
      danger: true,
    },
    deleteSelected: {
      text: `شما در حال حذف گروهی ${selectedIds.length} مخاطب هستید! آیا مطمئن هستید؟`,
      confirmText: "حذف",
      danger: true,
    },
  };

  const value = {
    contacts,
    contact,
    formResetKey,
    search,
    editingId,
    selectMode,
    selectedIds,
    modal,
    message,
    filteredContacts,
    modalInfo,
    requestConfirmation,
    editHandler,
    cancelEditHandler,
    deleteHandler,
    searchHandler,
    toggleSelectMode,
    selectHandler,
    selectAllHandler,
    deleteSelectedHandler,
    confirmHandler,
    cancelModalHandler,
    setMessage,
  };

  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts() {
  const context = useContext(ContactsContext);

  if (!context) {
    throw new Error("useContacts باید داخل ContactsProvider استفاده شود.");
  }

  return context;
}
