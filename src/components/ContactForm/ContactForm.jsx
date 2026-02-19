import { useDispatch } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import { addContact } from '../../redux/contacts/operations';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      onSubmit={handleSubmit}
    >
      <Form>
        <Field name="name" placeholder="Name" required />
        <Field name="number" placeholder="Number" required />
        <button type="submit">Add Contact</button>
      </Form>
    </Formik>
  );
}
