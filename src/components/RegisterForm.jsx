import React from 'react';
import { FormControl } from '@mui/material';
import { Box } from '@mui/material';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';

const initialValues = {
    username: '',
    address: '',
    mobile: '',
    email: '',
    gender: '',
    dob: '',
    course: '',
};
const validationSchema = Yup.object({
    username: Yup.string().required('Name is required'),
    address: Yup.string().required('Address is Required'),
    mobile: Yup.string()
        .matches(/^\d{10}$/, 'Must be exactly 10 digits')
        .required('Mobile is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    gender: Yup.string().required('Please select your gender'),
    dob: Yup.string().required('Date of birth is required'),
    course: Yup.string().required('Please select a course'),
});

function RegisterForm() {
    return (
        <div className='d-flex align-items-center justify-content-center h-100vh'>
            <Box className="my-5 p-4 rounded-2 shadow" sx={{ width: 400, backgroundColor: 'rgba(218, 221, 230, 0.9)' }}>
                <h4 className="text-center fw-bold mb-4">Higher Secondary Admission Form</h4>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values, { resetForm }) => {
                         // console.log('Submitted:', values);
                        Swal.fire({
                            title: '✅ Data Stored Successfully!',
                            html: `
                            <strong>Name:</strong> ${values.username}<br/>
                            <strong>Address:</strong> ${values.address}<br/>
                            <strong>Mobile:</strong> ${values.mobile}<br/>
                            <strong>Email:</strong> ${values.email}<br/>
                            <strong>DOB:</strong> ${values.dob}<br/>
                            <strong>Gender:</strong> ${values.gender}<br/>
                            <strong>Course:</strong> ${values.course} `,
                            icon: 'success',
                            confirmButtonText: 'OK',
                        });
                        resetForm()

                    }}
                >
                    <Form>
                        <FormControl sx={{ gap: 2, display: 'flex', flexDirection: 'column' }}>
                            <label htmlFor="username">Name :</label>
                            <Field id="username" name="username" className="form-control" type="text" />
                            <ErrorMessage name="username" component="div" className="text-danger" />


                            <label htmlFor="address">Address :</label>
                            <Field as="textarea" id="address" name="address" className="form-control" rows="3" />
                            <ErrorMessage name="address" component="div" className="text-danger" />

                            <label htmlFor="mobile">Mobile No :</label>
                            <Field id="mobile" name="mobile" className="form-control" type="tel" />
                            <ErrorMessage name="mobile" component="div" className="text-danger" />


                            <label htmlFor="email">E-mail :</label>
                            <Field id="email" name="email" className="form-control" type="email" />
                            <ErrorMessage name="email" component="div" className="text-danger" />

                            <label htmlFor="dob">Date Of Birth :</label>
                            <Field id="dob" name="dob" className="form-control" type="date" />
                            <ErrorMessage name="dob" component="div" className="text-danger" />

                            <label>Gender:</label>
                            <div className="d-flex gap-3">
                                <label>
                                    <Field type="radio" name="gender" value="Male" /> Male
                                </label>
                                <label>
                                    <Field type="radio" name="gender" value="Female" /> Female
                                </label>
                                <label>
                                    <Field type="radio" name="gender" value="Other" /> Other
                                </label>
                            </div>
                            <ErrorMessage name="gender" component="div" className="text-danger" />

                            <label htmlFor="course">Course :</label>
                            <Field as="select" id="course" name="course" className="form-control">
                                <option value="">Select a course</option>
                                <option value="Biology">Biology</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Commerce">Commerce</option>
                                <option value="Humanities">Humanities</option>
                            </Field>
                            <ErrorMessage name="course" component="div" className="text-danger" />


                            <div className="mt-4 d-flex justify-content-end gap-2">
                                <button type="submit" className="btn btn-success">REGISTER</button>
                                <button type="reset" className="btn btn-secondary">CANCEL</button>
                            </div>
                        </FormControl>
                    </Form>
                </Formik>
            </Box>
        </div>
    );
}

export default RegisterForm;