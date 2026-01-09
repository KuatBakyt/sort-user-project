import { useForm, useFieldArray } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import React from "react";
import { Form, Button, Spinner, Row, Col } from "react-bootstrap";
import type { CreateUserDTO } from "../../types/users";
import { useGetUserByIdQuery, useUpdateUserMutation } from "../../api/usesApi";
import Alert from 'react-bootstrap/Alert';

export default function EditUserForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: user, isLoading } = useGetUserByIdQuery(Number(id));
  const [updateUser] = useUpdateUserMutation();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CreateUserDTO>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      skills: [""],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "skills" });

  React.useEffect(() => {
    if (user) {
      reset({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        skills: user.skills?.length ? user.skills : [""],
        dateRegistered: user.dateRegistered,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: CreateUserDTO) => {
    try {
      await updateUser({ id: Number(id), body: data });
    } catch (error) {
      console.error("Ошибка при обновлении пользователя:", error);
      alert();
      <Alert variant="success">
        <Alert.Heading>Внимание!</Alert.Heading>
        "Не удалось сохранить изменения"
      </Alert>
    }

    navigate("/users");
  };

  if (isLoading)
    return (
      <div className="loading-spinner">
        <Spinner animation="border" />
      </div>
    );

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="edit-user-form">
      <h3 className="form-title">Редактировать пользователя</h3>

      <Form.Group className="form-group">
        <Form.Label>Имя</Form.Label>
        <Form.Control
          {...register("firstName", { required: "Обязательное поле" })}
          isInvalid={!!errors.firstName}
        />
        <Form.Control.Feedback type="invalid">
          {errors.firstName?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="form-group">
        <Form.Label>Фамилия</Form.Label>
        <Form.Control
          {...register("lastName", { required: "Обязательное поле" })}
          isInvalid={!!errors.lastName}
        />
        <Form.Control.Feedback type="invalid">
          {errors.lastName?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="form-group">
        <Form.Label>Email</Form.Label>
        <Form.Control
          {...register("email", {
            required: "Обязательное поле",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Некорректный email",
            },
          })}
          isInvalid={!!errors.email}
        />
        <Form.Control.Feedback type="invalid">
          {errors.email?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="form-group">
        {fields.map((field, index) => (
          <Row key={field.id} className="skills-row">
            <Col>
              <Form.Control
                {...register(`skills.${index}`, {
                  required: "Навык не может быть пустым",
                })}
                isInvalid={!!errors.skills?.[index]}
              />
              <Form.Control.Feedback type="invalid">
                {errors.skills?.[index]?.message}
              </Form.Control.Feedback>
            </Col>
            <Col xs="auto">
              <Button
                variant="outline-danger"
                type="button"
                onClick={() => remove(index)}
              >
                Удалить
              </Button>
            </Col>
          </Row>
        ))}
        <Button
          variant="outline-primary"
          type="button"
          className="add-skill-btn"
          onClick={() => append("")}
        >
          + Добавить навык
        </Button>
      </Form.Group>

      <div className="form-actions">
        <Button type="submit" variant="success">
          Сохранить
        </Button>
        <Button type="button" variant="secondary" onClick={() => navigate("/users")}>
          Отмена
        </Button>
      </div>
    </Form>
  );
}