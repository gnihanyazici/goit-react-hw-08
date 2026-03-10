import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useDispatch } from 'react-redux';
import { addContact } from '../../redux/contacts/operations';
import toast from 'react-hot-toast'; // İsteğe bağlı bildirim
import css from './ContactForm.module.css';

export default function ContactForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    // values nesnesi { name: '...', number: '...' } formatında olmalıdır
    dispatch(addContact({ name: values.name, number: values.number }))
      .unwrap()
      .then(() => {
        toast.success('Kişi başarıyla eklendi!');
        actions.resetForm();
      })
      .catch(() => {
        toast.error('Kişi eklenirken bir hata oluştu.');
      });
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div className={css.fieldGroup}>
          <label htmlFor="name">İsim</label>
          <Field type="text" name="name" id="name" required />
          <ErrorMessage name="name" component="span" className={css.error} />
        </div>

        <div className={css.fieldGroup}>
          <label htmlFor="number">Numara</label>
          <Field type="tel" name="number" id="number" required />
          <ErrorMessage name="number" component="span" className={css.error} />
        </div>

        <button type="submit" className={css.btn}>Kişi Ekle</button>
      </Form>
    </Formik>
  );
}