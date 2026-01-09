import UserTable from '../UserTable/UserTable';
import { useDeleteUserMutation, useGetUsersQuery } from '../../api/usesApi';
import { useState } from 'react';
import AddUserModal from '../AddUserModal/AddUserModal';
import type { SortState } from '../../types/sort';
import { Container, Row, Col, Button, Form, Spinner, Pagination } from 'react-bootstrap';

export default function UsersList() {
  const [page, setPage] = useState(0);
  const limit = 10;
  const skip = page * limit;

  const { data, isLoading } = useGetUsersQuery({ limit, skip });
  const users = data?.users ?? [];
  const total = data?.total ?? 0;
  const maxPage = Math.ceil(total / limit);

  const [deleteUser] = useDeleteUserMutation();
  const [open, setOpen] = useState(false);

  const [sortState, setSortState] = useState<SortState>({
    sortField: 'firstName',
    sortOrder: 'asc',
  });

  const sortedUsers = [...users].sort((a, b) => {
    if (!sortState.sortField) return 0;

    if (sortState.sortField === 'firstName') {
      const nameA = a.firstName.toLowerCase();
      const nameB = b.firstName.toLowerCase();
      return sortState.sortOrder === 'asc'
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    }

    if (sortState.sortField === 'birthDate') {
      const dateA = new Date(a.dateRegistered).getTime();
      const dateB = new Date(b.dateRegistered).getTime();
      return sortState.sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    }

    return 0;
  });

  return (
    <Container className="py-4">
      <Row className="mb-3 align-items-center">
        <Col>
          <h2 className="mb-0">Пользователи</h2>
        </Col>
        <Col xs="auto">
          <Form className="d-flex gap-2">
            <Form.Select
              value={sortState.sortField}
              onChange={(e) =>
                setSortState((prev) => ({
                  ...prev,
                  sortField: e.target.value as SortState['sortField'],
                }))
              }
            >
              <option value="firstName">По имени</option>
              <option value="birthDate">По дате регистрации</option>
            </Form.Select>
            <Form.Select
              value={sortState.sortOrder}
              onChange={(e) =>
                setSortState((prev) => ({
                  ...prev,
                  sortOrder: e.target.value as SortState['sortOrder'],
                }))
              }
            >
              <option value="asc">↑ Возрастание</option>
              <option value="desc">↓ Убывание</option>
            </Form.Select>
          </Form>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => setOpen(true)}>
            + Добавить
          </Button>
        </Col>
      </Row>

      {isLoading ? (
        <div className="text-center my-4">
          <Spinner animation="border" />
        </div>
      ) : (
        <UserTable users={sortedUsers} onDelete={(id) => deleteUser(id)} loading={isLoading} />
      )}

      <Row className="mt-4">
        <Col className="d-flex justify-content-center">
          <Pagination>
            <Pagination.Prev onClick={() => setPage(page - 1)} disabled={page === 0}>
              ← Назад
            </Pagination.Prev>
            <Pagination.Item active>
              Страница {page + 1} из {maxPage}
            </Pagination.Item>
            <Pagination.Next onClick={() => setPage(page + 1)} disabled={page + 1 >= maxPage}>
              Вперёд →
            </Pagination.Next>
          </Pagination>
        </Col>
      </Row>

      {open && <AddUserModal onClose={() => setOpen(false)} />}
    </Container>
  );
}