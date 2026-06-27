import axios from "axios";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import { IoMdTrash } from "react-icons/io";

const validationSchema = Yup.object({
  adm_number: Yup.string().required("Admission number is required"),
  first_name: Yup.string().required("Firstname is required"),
  last_name: Yup.string().required("Lastname is required"),
  dob: Yup.string().required("DOB is required"),
  gender: Yup.string().required("Gender is required"),
  standard: Yup.string().required("Standard is required"),
  section: Yup.string().required("Section is required"),
  parent_name: Yup.string().required("Parent name is required"),
  parent_mobile: Yup.number().required("Parent mobile is required"),
  email: Yup.string().required("Email is required"),
  address: Yup.string().required("Address is required"),
  admission_date: Yup.string(),
  status: Yup.string(),
});
const Student = () => {
  const token = useSelector((state) => state.auth.token);
  const [students, setStudents] = useState([]);

  const handleRegisterStudent = async (values, resetForm) => {
    try {
      console.log("token", token);
      const response = await axios.post(
        `http://localhost:3001/student/create_student`,

        {
          adm_number: values.adm_number,
          first_name: values.first_name,
          last_name: values.last_name,
          dob: values.dob,
          gender: values.gender,
          standard: values.standard,
          section: values.section,
          parent_name: values.parent_name,
          parent_mobile: values.parent_mobile,
          email: values.email,
          address: values.address,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.status === 201) {
        alert("Student register successful");
        resetForm();
        await handleStudents();
      }
    } catch (error) {
      console.error("Error while login", error.message);
    }
  };

  const handleStudents = async () => {
    try {
      const response2 = await axios.get(
        `http://localhost:3001/student/all_students`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response2.status === 200) {
        setStudents(response2.data.students);
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.error("Error while fetching studetns", error.message);
    }
  };

  const handleDelete = async (studentId) => {
    try {
      console.log(studentId);
      const response1 = await axios.delete(
        `http://localhost:3001/student/delete/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response1.status === 200) {
        alert(`Student deleted successful!`);
        await handleStudents();
      }
    } catch (error) {
      console.error("Error while deleting student", error.message);
    }
  };

  useEffect(() => {
    handleStudents();
  }, [token]);

  return (
    <div>
      <Container>
        <Row>
          <Col md={6}>
            <Card>
              <Card.Body>
                <Formik
                  initialValues={{
                    adm_number: "",
                    first_name: "",
                    last_name: "",
                    dob: "",
                    gender: "",
                    standard: "",
                    section: "",
                    parent_name: "",
                    parent_mobile: "",
                    email: "",
                    address: "",
                  }}
                  validationSchema={validationSchema}
                  onSubmit={(values, { resetForm }) => {
                    handleRegisterStudent(values, resetForm);
                  }}
                >
                  {({
                    handleSubmit,
                    handleChange,
                    errors,
                    values,
                    touched,
                  }) => (
                    <Form onSubmit={handleSubmit}>
                      <h5>Student Registration</h5>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Admission Number
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="adm_number"
                          value={values.adm_number}
                          onChange={handleChange}
                          isInvalid={errors.adm_number && touched.adm_number}
                        />
                        {errors.adm_number && touched.adm_number && (
                          <p className="text-danger">{errors.adm_number}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Firstname
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="first_name"
                          value={values.first_name}
                          onChange={handleChange}
                          isInvalid={errors.first_name && touched.first_name}
                        />
                        {errors.first_name && touched.first_name && (
                          <p className="text-danger">{errors.first_name}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Lastname
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="last_name"
                          value={values.last_name}
                          onChange={handleChange}
                          isInvalid={errors.last_name && touched.last_name}
                        />
                        {errors.last_name && touched.last_name && (
                          <p className="text-danger">{errors.last_name}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          DOB
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="dob"
                          value={values.dob}
                          onChange={handleChange}
                          isInvalid={errors.dob && touched.dob}
                        />
                        {errors.dob && touched.dob && (
                          <p className="text-danger">{errors.dob}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Gender
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="gender"
                          value={values.gender}
                          onChange={handleChange}
                          isInvalid={errors.gender && touched.gender}
                        />
                        {errors.gender && touched.gender && (
                          <p className="text-danger">{errors.gender}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Standard
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="standard"
                          value={values.standard}
                          onChange={handleChange}
                          isInvalid={errors.standard && touched.standard}
                        />
                        {errors.standard && touched.standard && (
                          <p className="text-danger">{errors.standard}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Section
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="section"
                          value={values.section}
                          onChange={handleChange}
                          isInvalid={errors.section && touched.section}
                        />
                        {errors.section && touched.section && (
                          <p className="text-danger">{errors.section}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Parent Name
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="parent_name"
                          value={values.parent_name}
                          onChange={handleChange}
                          isInvalid={errors.parent_name && touched.parent_name}
                        />
                        {errors.parent_name && touched.parent_name && (
                          <p className="text-danger">{errors.parent_name}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Parent Mobile
                        </Form.Label>
                        <Form.Control
                          type="number"
                          name="parent_mobile"
                          value={values.parent_mobile}
                          onChange={handleChange}
                          isInvalid={
                            errors.parent_mobile && touched.parent_mobile
                          }
                        />
                        {errors.parent_mobile && touched.parent_mobile && (
                          <p className="text-danger">{errors.parent_mobile}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Email
                        </Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={values.email}
                          onChange={handleChange}
                          isInvalid={errors.email && touched.email}
                        />
                        {errors.email && touched.email && (
                          <p className="text-danger">{errors.email}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Address
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="address"
                          value={values.address}
                          onChange={handleChange}
                          isInvalid={errors.address && touched.address}
                        />
                        {errors.address && touched.address && (
                          <p className="text-danger">{errors.address}</p>
                        )}
                      </Form.Group>

                      <Form.Group>
                        <Form.Label className="d-flex justify-content-start">
                          Admission Date
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="admission_date"
                          value={values.admission_date}
                          onChange={handleChange}
                          isInvalid={
                            errors.admission_date && touched.admission_date
                          }
                        />
                        {errors.admission_date && touched.admission_date && (
                          <p className="text-danger">{errors.admission_date}</p>
                        )}
                      </Form.Group>

                      <Button type="submit" className="w-100 mt-4">
                        Submit
                      </Button>
                    </Form>
                  )}
                </Formik>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            {students.length === 0 ? (
              <p>No students found!</p>
            ) : (
              students.map((student) => (
                <Card className="mt-3">
                  <Card.Header>{student.adm_number}</Card.Header>
                  <Card.Body key={student._id}>
                    <p className="d-flex justify-content-start">
                      <b>Firstname: </b>
                      {student.first_name}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Lastname: </b>
                      {student.last_name}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>DOB: </b>
                      {student.dob}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Gender: </b>
                      {student.gender}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Standard: </b>
                      {student.standard}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Section: </b>
                      {student.section}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Parent Name:</b> {student.parent_name}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Parent Mobile:</b> {student.parent_mobile}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Email: </b>
                      {student.email}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Address: </b>
                      {student.address}
                    </p>
                    <p className="d-flex justify-content-start">
                      <b>Admission Date:</b> {student.admission_date}
                    </p>
                  </Card.Body>
                  <Card.Footer className="d-flex justify-content-around">
                    <h3>{student.status}</h3>
                    {/* <IoMdTrash onClick={handleDelete(student._id)} /> */}
                    <IoMdTrash
                      style={{ cursor: "pointer" }}
                      onClick={() => handleDelete(student._id)}
                    />
                  </Card.Footer>
                </Card>
              ))
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Student;
