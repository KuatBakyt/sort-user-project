import { useForm, useFieldArray, Controller } from "react-hook-form";
import type { CreateUserDTO } from "../../types/users";
import { useAddUserMutation } from "../../api/usesApi";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import Alert from 'react-bootstrap/Alert';

type Props = { onClose: () => void };

function addUserModal({ onClose }: Props) {
  const [addUser] = useAddUserMutation();

  const { control, handleSubmit, formState: { errors } } = useForm<CreateUserDTO>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      skills: [""],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "skills",
  });

  const onSubmit = async (data: CreateUserDTO) => {
    try {
      await addUser({
        ...data,
        dateRegistered: new Date().toISOString().split("T")[0],
      });
    } catch (error) {
      console.error("Ошибка при обновлении пользователя:", error);
      <Alert variant="success">
        <Alert.Heading>Внимание!</Alert.Heading>
        "Не удалось сохранить изменения"
      </Alert>
    }
    onClose();
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light user-create-modal">
      <Card style={{ width: "600px" }} className="p-4 shadow">
        <Card.Body>
          <h4 className="mb-3 text-center">Создать пользователя</h4>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Имя</Form.Label>
              <Controller
                name="firstName"
                control={control}
                rules={{ required: "Обязательное поле" }}
                render={({ field }) => (
                  <Form.Control {...field} isInvalid={!!errors.firstName} />
                )}
              />
              <Form.Control.Feedback type="invalid">
                {errors.firstName?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Фамилия</Form.Label>
              <Controller
                name="lastName"
                control={control}
                rules={{ required: "Обязательное поле" }}
                render={({ field }) => (
                  <Form.Control {...field} isInvalid={!!errors.lastName} />
                )}
              />
              <Form.Control.Feedback type="invalid">
                {errors.lastName?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Обязательное поле",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Некорректный email",
                  },
                }}
                render={({ field }) => (
                  <Form.Control {...field} isInvalid={!!errors.email} />
                )}
              />
              <Form.Control.Feedback type="invalid">
                {errors.email?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              {fields.map((field, index) => (
                <Row key={field.id} className="mb-2">
                  <Col>
                    <Controller
                      name={`skills.${index}`}
                      control={control}
                      rules={{ required: "Навык не может быть пустым" }}
                      render={({ field }) => (
                        <Form.Control {...field} isInvalid={!!errors.skills?.[index]} />
                      )}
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
              <Button variant="outline-primary" type="button" onClick={() => append("")}>
                + Добавить навык
              </Button>
            </Form.Group>

            <div className="d-flex justify-content-between mt-3">
              <Button type="submit" variant="success">Создать</Button>
              <Button type="button" variant="secondary" onClick={onClose}>Отмена</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default addUserModal;