import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchContacts } from '../../redux/contacts/operations';

import ContactForm from '../../components/ContactForm/ContactForm';
import ContactList from '../../components/ContactList/ContactList';
import Filter from '../../components/Filter/Filter';

export default function ContactsPage() {
  const dispatch = useDispatch();

useEffect(() => {
  dispatch(fetchContacts());
}, []);

  return (
    <>
      <ContactForm />
      <Filter />
      <ContactList />
    </>
  );
}
