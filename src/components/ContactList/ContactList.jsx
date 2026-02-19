import { useSelector } from 'react-redux';
import { selectFilteredContacts } from '../../redux/contacts/selectors';
import Contact from '../Contact/Contact';

export default function ContactList() {
  const contacts = useSelector(selectFilteredContacts);
  if (!contacts || contacts.length === 0) {
    return <p>No contacts yet</p>;
  }

  return (
    <ul>
      {contacts.map(contact => (
  <Contact key={contact.id} contact={contact} />
))}
    </ul>
  );


}
