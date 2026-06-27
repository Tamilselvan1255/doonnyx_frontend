import axios from "axios";
import { Formik } from "formik";
import React from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { addToken } from "../redux/tokenSlice";

const validationSchema = Yup.object({
  email: Yup.string().required("Email is required"),
  password: Yup.string().required("Password is required"),
});
const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (values) => {
    try {
      const response = await axios.post(
        `http://localhost:3001/user/user_login`,
        {
          email: values.email,
          password: values.password,
        },
      );

      if (response.status === 200) {
        alert("Login successful");
        navigate("/student");
        dispatch(addToken(response.data.token));
      }
    } catch (error) {
      console.error("Error while login", error.message);
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Formik
                initialValues={{
                  email: "",
                  password: "",
                }}
                validationSchema={validationSchema}
                onSubmit={(values) => {
                  handleLogin(values);
                }}
              >
                {({ handleSubmit, handleChange, errors, values, touched }) => (
                  <Form onSubmit={handleSubmit}>
                    <h5>Login</h5>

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
                        Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={errors.password && touched.password}
                      />
                      {errors.password && touched.password && (
                        <p className="text-danger">{errors.password}</p>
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
      </Row>
    </div>
  );
};

export default Home;
