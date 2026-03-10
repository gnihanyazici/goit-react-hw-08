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
  }, [dispatch]);

  return (
    <>
    <h1>Donma Testi Başlıyor...</h1>
      {/* Aşağıdaki 3 satırı geçici olarak yoruma alıyoruz! 
        Eğer sayfa donmazsa, suçlu bunlardan birinin içinde demektir.
      */}
       <ContactForm />
       <Filter />
      <ContactList />
    </>
  );
}