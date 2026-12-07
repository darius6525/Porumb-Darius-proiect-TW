import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import { deleteTask, fetchCategorii, fetchTask, updateTask } from "../api.js";
import { ETICHETE_PRIORITATE } from "../constants.js";
import styles from "./TaskDetaliuPage.module.css";

export default function TaskDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchTask(id), fetchCategorii()])
      .then(([dateTask, dateCategorii]) => {
        if (!ignore) {
          setTask(dateTask);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateTask(task.id, modificari);
    setTask(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${task.titlu}”?`)) return;
    try {
      await deleteTask(task.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !task) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Task-ul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează task</h2>
          <TaskForm
            categorii={categorii}
            initial={task}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2 className={task.gata ? styles.done : undefined} data-testid="detail-title">
            {task.titlu}
          </h2>
          <dl className={styles.fields}>
            <dt>Prioritate</dt>
            <dd>
              <span className={`badge badge-${task.prioritate}`}>
                {ETICHETE_PRIORITATE[task.prioritate] || task.prioritate}
              </span>
            </dd>
            <dt>Categorie</dt>
            <dd>{task.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Status</dt>
            <dd>{task.gata ? "Gata" : "Activ"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(task.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
              Editează
            </button>
            <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
