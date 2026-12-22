
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getUserId } from '../Api/api';

// CLOUDINARY IMAGE OPTIMIZATION
function getOptimizedUrl(url) {
  if (!url) return '';

  if (url.includes('/upload/')) {
    return url.replace(
      '/upload/',
      '/upload/w_800,q_auto,f_auto,c_limit/'
    );
  }

  return url;
}

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editImage, setEditImage] = useState(null);
  const [updating, setUpdating] = useState(false);

  const [proofImage, setProofImage] = useState(null);
  const [completingId, setCompletingId] = useState(null);
  const [completing, setCompleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();
  const name = localStorage.getItem('name') || 'User';
  const userId = getUserId();

  // FETCH TASKS
  const fetchTasks = useCallback(async (selectedFilter = filter) => {
    if (!userId) {
      navigate('/login');
      return;
    }

    try {
      setFetching(true);

      const params = { userId };

      if (selectedFilter) {
        params.status = selectedFilter;
      }

      const res = await api.get('/tasks', { params });

      setTasks(res.data);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to fetch tasks.'
      );
    } finally {
      setFetching(false);
    }
  }, [filter, userId, navigate]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // CREATE TASK
  async function handleCreate(e) {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    const formData = new FormData();

    formData.append('title', title);
    formData.append('description', description);
    formData.append('userId', userId);
    formData.append('status', 'Pending');

    if (image) {
      formData.append('image', image);
    }

    try {
      setLoading(true);

      await api.post('/tasks', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setTitle('');
      setDescription('');
      setImage(null);

      document.getElementById('task-image').value = '';

      setFilter('');
      await fetchTasks('');

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to create task.'
      );
    } finally {
      setLoading(false);
    }
  }

  // DELETE TASK
  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setError('');

    try {
      setDeletingId(id);

      await api.delete('/tasks/' + id, {
        data: { userId }
      });

      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to delete task.'
      );
    } finally {
      setDeletingId(null);
    }
  }

  // START EDIT
  function startEdit(task) {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditImage(null);
    setError('');
  }

  // CANCEL EDIT
  function cancelEdit() {
    setEditingId(null);
    setEditImage(null);
  }

  // UPDATE TASK
  async function handleUpdate(e) {
    e.preventDefault();
    setError('');

    if (!editTitle.trim()) {
      setError('Task title is required.');
      return;
    }

    const formData = new FormData();

    formData.append('title', editTitle);
    formData.append('description', editDescription);
    formData.append('userId', userId);

    if (editImage) {
      formData.append('image', editImage);
    }

    try {
      setUpdating(true);

      await api.put('/tasks/' + editingId, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setEditingId(null);
      setEditImage(null);

      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to update task.'
      );
    } finally {
      setUpdating(false);
    }
  }

  // COMPLETE TASK
  async function handleComplete(task) {
    setError('');

    if (!proofImage) {
      setError('Please upload a proof image to complete this task.');
      return;
    }

    const formData = new FormData();

    formData.append('status', 'Completed');
    formData.append('userId', userId);
    formData.append('image', proofImage);

    try {
      setCompleting(true);

      await api.put('/tasks/' + task.id, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setProofImage(null);
      setCompletingId(null);

      setFilter('Completed');
      await fetchTasks('Completed');

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to complete task.'
      );
    } finally {
      setCompleting(false);
    }
  }

  // LOGOUT
  function handleLogout() {
    localStorage.removeItem('userId');
    localStorage.removeItem('name');
    navigate('/login');
  }

  // FILTER TABS
  const tabs = [
    { label: 'All', value: '' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
              CK
            </div>

            <div>
              <h2 className="font-bold text-lg">ChineduK</h2>
              <p className="text-xs text-slate-400">
                Personal task manager
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors duration-300"
          >
            Logout
          </button>

        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

        
        <section className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            TASK MANAGER WORKSPACE
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Welcome, {name}
          </h1>

          <p className="text-slate-500 mt-2">
            Organize your work and keep track of your progress.
          </p>
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="flex justify-between items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
            <p className="text-sm">{error}</p>

            <button
              type="button"
              onClick={() => setError('')}
              className="font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* CREATE TASK */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 mb-8">

          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Create a task
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Add a new activity to your task list.
            </p>
          </div>

          <form onSubmit={handleCreate}>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Task title
              </label>

              <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Description
              </label>

              <textarea
                placeholder="Add more details about this task..."
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none resize-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Attach image (optional)
              </label>

              <input
                id="task-image"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0] || null)}
                className="w-full text-sm text-slate-500 border border-slate-200 rounded-xl p-3 file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold hover:file:bg-blue-100"
              />

              {image && (
                <p className="text-xs text-blue-600 mt-2">
                  Selected: {image.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Creating...' : '+ Add task'}
            </button>

          </form>
        </section>

        {/* TASKS */}
        <section>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                My tasks
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage your activities.
              </p>
            </div>

            {/* FILTERS */}
            <div className="flex gap-1 bg-slate-200 p-1 rounded-xl">

              {tabs.map((tab) => (
                <button
                  key={tab.value || 'all'}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-300 ease-in-out ${
                    filter === tab.value
                      ? tab.value === ''
                        ? 'bg-blue-600 text-white shadow-sm'
                        : tab.value === 'Pending'
                          ? 'bg-amber-500 text-white shadow-sm'
                          : 'bg-green-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

            </div>

          </div>

          {/* TASK LIST */}
          <div className="space-y-4">

            {fetching ? (

              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <div className="w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-3"></div>
                <p className="text-sm text-slate-500">
                  Loading tasks...
                </p>
              </div>

            ) : tasks.length === 0 ? (

              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <div className="text-3xl mb-3">📝</div>

                <h3 className="font-bold text-slate-800">
                  {filter ? `No ${filter} tasks` : 'No tasks yet'}
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  {filter
                    ? 'There are no tasks in this category.'
                    : 'Create your first task to get started.'}
                </p>
              </div>

            ) : (

              tasks.map((task) => (

                <article
                  key={task.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-md transition-all duration-300"
                >

                  {/* EDIT FORM */}
                  {editingId === task.id && (

                    <form
                      onSubmit={handleUpdate}
                      className="p-5 sm:p-6 space-y-4"
                    >

                      <div>
                        <h3 className="font-bold text-lg">
                          Edit task
                        </h3>

                        <p className="text-sm text-slate-500">
                          Update the details of your task.
                        </p>
                      </div>

                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Task title"
                        className="w-full border border-slate-200 bg-slate-50 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Task description"
                        rows="3"
                        className="w-full border border-slate-200 bg-slate-50 p-3 rounded-xl outline-none resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                      />

                      <div>
                        <label className="block text-sm font-semibold mb-2">
                          Replace image (optional)
                        </label>

                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setEditImage(e.target.files[0] || null)}
                          className="w-full text-sm text-slate-500"
                        />

                        {editImage && (
                          <p className="text-xs text-blue-600 mt-2">
                            Selected: {editImage.name}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-3">

                        <button
                          type="submit"
                          disabled={updating}
                          className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                          {updating ? 'Saving...' : 'Save changes'}
                        </button>

                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="bg-slate-100 text-slate-700 px-5 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
                        >
                          Cancel
                        </button>

                      </div>

                    </form>
                  )}

                  {/* TASK DETAILS */}
                  {editingId !== task.id && (

                    <div className="p-5 sm:p-6">

                      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">

                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-slate-900 break-words">
                            {task.title}
                          </h3>

                          <p className="text-sm text-slate-500 mt-2 whitespace-pre-wrap leading-relaxed">
                            {task.description || 'No description provided.'}
                          </p>
                        </div>

                        <span
                          className={`self-start shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                            task.status === 'Completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {task.status === 'Completed' ? 'Completed' : 'Pending'}
                        </span>

                      </div>

                      
                      {task.imageUrl && (
                        <div className="mt-4 rounded-xl overflow-hidden bg-slate-100">
                          <img
                            src={task.imageUrl}
                            alt={task.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full max-h-72 object-cover"
                          />
                        </div>
                      )}

                     
                      <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100">

                        <button
                          type="button"
                          onClick={() => startEdit(task)}
                          className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100 transition-colors"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(task.id)}
                          disabled={deletingId === task.id}
                          className="px-4 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition-colors disabled:opacity-50"
                        >
                          {deletingId === task.id ? 'Deleting...' : 'Delete'}
                        </button>

                        {task.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => {
                              setCompletingId(
                                completingId === task.id ? null : task.id
                              );
                              setProofImage(null);
                              setError('');
                            }}
                            className="px-4 py-2 rounded-lg bg-green-50 text-green-700 text-sm font-semibold hover:bg-green-100 transition-colors"
                          >
                            Mark completed
                          </button>
                        )}

                      </div>

                      {/* PROOF IMAGE FORM */}
                      {completingId === task.id && (

                        <div className="mt-5 p-5 bg-green-50 border border-green-200 rounded-xl">

                          <h4 className="font-bold text-green-800">
                            Complete this task
                          </h4>

                          <p className="text-sm text-green-700 mt-1 mb-4">
                            Upload an image as proof of completion.
                          </p>

                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setProofImage(e.target.files[0] || null)}
                            className="w-full text-sm text-slate-600 bg-white border border-green-200 rounded-lg p-3"
                          />

                          {proofImage && (
                            <p className="text-xs text-green-700 mt-2">
                              Selected: {proofImage.name}
                            </p>
                          )}

                          <div className="flex flex-wrap gap-3 mt-4">

                            <button
                              type="button"
                              onClick={() => handleComplete(task)}
                              disabled={completing}
                              className="bg-green-600 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
                            >
                              {completing ? 'Completing...' : 'Confirm completion'}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setCompletingId(null);
                                setProofImage(null);
                              }}
                              disabled={completing}
                              className="bg-white border border-slate-200 text-slate-700 px-5 py-3 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors"
                            >
                              Cancel
                            </button>

                          </div>

                        </div>

                      )}

                    </div>

                  )}

                </article>

              ))

            )}

          </div>

        </section>

       
        <footer className="text-center text-xs text-slate-400 py-8">
            ChineduK · 2026
        </footer>

      </main>

    </div>
  );
}

export default Tasks;
