import { useDispatch } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import { register } from '../../redux/auth/operations';

export default function RegistrationForm() {
  const dispatch = useDispatch();

  const handleSubmit = async (values, actions) => {
  try {
    await dispatch(register(values)).unwrap();
    actions.resetForm();
  } catch (error) {
    console.log(error);
  }
  };

  return (
    <Formik
      initialValues={{ name: '', email: '', password: '' }}
      onSubmit={handleSubmit}
    >
      <Form>
        <label>
          Name
          <Field type="text" name="name" required />
        </label>

        <label>
          Email
          <Field type="email" name="email" required />
        </label>

        <label>
          Password
          <Field type="password" name="password" required />
        </label>

        <button type="submit">Register</button>
      </Form>
    </Formik>
  );
}
