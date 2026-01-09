import { Link } from "react-router-dom";
import { Table, Button } from "react-bootstrap";
import type { SortField, SortOrder } from "../../types/sort";
import type { User } from "../../types/users";

type Props = {
  users: User[];
  onDelete: (id: number) => void;
  loading?: boolean;
  onSort?: (field: SortField) => void;
  sortField?: SortField;
  sortOrder?: SortOrder;
};

export default function UserTable({
  users,
  onDelete,
  loading,
  onSort,
  sortField,
  sortOrder,
}: Props) {
  if (loading) return <p>Загрузка...</p>;
  if (!users.length) return <p>Список пуст.</p>;

  const renderHeader = (label: string, field?: SortField) => {
    if (!field) return <th>{label}</th>;
    const isActive = sortField === field;
    const arrow = isActive ? (sortOrder === "asc" ? " ↑" : " ↓") : "";
    return (
      <th>
        <Button
          variant="link"
          size="sm"
          onClick={() => onSort?.(field)}
          style={{
            textDecoration: "none",
            fontWeight: isActive ? 700 : 400,
          }}
        >
          {label}
          {arrow}
        </Button>
      </th>
    );
  };

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          {renderHeader("ID")}
          {renderHeader("Имя", "firstName")}
          {renderHeader("Фамилия", "lastName")}
          {renderHeader("Email", "email")}
          {renderHeader("Навыки")}
          {renderHeader("Дата регистрации", "birthDate")}
          {renderHeader("Действия")}
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.firstName}</td>
            <td>{u.lastName}</td>
            <td>{u.email}</td>
            <td>{u.skills?.length ? u.skills.join(", ") : "—"}</td>
            <td>{u.dateRegistered ?? "—"}</td>
            <td className="d-flex gap-2">
              <Link to={`/users/${u.id}/edit`} className="btn btn-sm btn-outline-primary">
                Редактировать
              </Link>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => onDelete(u.id)}
              >
                Удалить
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}