import { useState } from "react";

// Los campos controlados arrancan con valores definidos: texto vacío o false.
const defaultData = {
  name: "",
  email: "",
  password: "",
  age: "",
  country: "",
  favStack: "",
  bio: "",
  newsletter: false,
  terms: false,
};

function Form() {
  // El borrador y los datos del último envío se guardan por separado.
  const [formData, setFormData] = useState(defaultData);
  const [data, setData] = useState(defaultData);

  const handleSubmit = (event) => {
    // Evita la navegación del navegador al enviar el formulario.
    event.preventDefault();

    // Guarda una copia del borrador antes de reiniciar sus valores.
    setData({ ...formData });
    setFormData({ ...defaultData });
  };

  const handleChange = (event) => {
    // Cada name identifica una clave del estado. Las casillas aportan checked.
    setFormData({
      ...formData,
      [event.target.name]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    });
  };

  return (
    <div className="row g-4">
      <div className="col-6">
        <form onSubmit={handleSubmit} className="d-grid gap-3">
          <div className="form-field">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              value={formData.name}
              onChange={handleChange}
              type="text"
              id="name"
              name="name"
              className="form-control"
              placeholder="Your name"
            />
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              value={formData.email}
              onChange={handleChange}
              type="email"
              id="email"
              name="email"
              className="form-control"
              placeholder="name@example.com"
            />
          </div>

          <div className="form-field">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              value={formData.password}
              onChange={handleChange}
              type="password"
              id="password"
              name="password"
              className="form-control"
            />
          </div>

          <div className="form-field">
            <label htmlFor="age" className="form-label">
              Age
            </label>
            <input
              value={formData.age}
              onChange={handleChange}
              type="number"
              id="age"
              name="age"
              className="form-control"
              min="0"
            />
          </div>

          <div className="form-field">
            <label htmlFor="country" className="form-label">
              Country
            </label>
            <select
              id="country"
              name="country"
              className="form-control"
              value={formData.country}
              onChange={handleChange}
            >
              <option value="">Select a country</option>
              <option value="spain">Spain</option>
              <option value="mexico">Mexico</option>
              <option value="argentina">Argentina</option>
              <option value="colombia">Colombia</option>
            </select>
          </div>

          {/* Los cambios de los radios llegan al fieldset y comparten la clave favStack. */}
          <fieldset
            name="favStack"
            className="d-grid gap-2"
            value={formData.favStack}
            onChange={handleChange}
          >
            <legend className="form-label">Favorite stack</legend>
            <div className="form-field">
              <input
                type="radio"
                id="stack-frontend"
                name="favStack"
                value="frontend"
                className="radio"
              />
              <label htmlFor="stack-frontend">Frontend</label>
            </div>
            <div className="form-field">
              <input
                type="radio"
                id="stack-backend"
                name="favStack"
                value="backend"
                className="radio"
              />
              <label htmlFor="stack-backend">Backend</label>
            </div>
            <div className="form-field">
              <input
                type="radio"
                id="stack-fullstack"
                name="favStack"
                value="fullstack"
                className="radio"
              />
              <label htmlFor="stack-fullstack">Fullstack</label>
            </div>
          </fieldset>

          <div className="form-field">
            <label htmlFor="bio" className="form-label">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={handleChange}
              id="bio"
              name="bio"
              rows="3"
              className="form-control"
              placeholder="Tell us about yourself"
            />
          </div>

          <div className="form-field">
            <input
              checked={formData.newsletter}
              onChange={handleChange}
              type="checkbox"
              id="newsletter"
              name="newsletter"
              className="check"
            />
            <label htmlFor="newsletter">Subscribe to the newsletter</label>
          </div>

          <div className="form-field">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              className="check"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label htmlFor="terms">I accept the terms and conditions</label>
          </div>

          <div>
            <button type="submit" className="btn btn-solid theme-primary">
              Submit
            </button>
          </div>
        </form>
      </div>

      <div className="col-6">
        {/* El primer panel muestra el borrador mientras se edita. */}
        <div className="card mb-5">
          <pre className="p-4">{JSON.stringify(formData, null, 2)}</pre>
        </div>
        <div className="card">
          <div className="card-header">Submitted data</div>
          <div className="card-body">
            {!data ? (
              <p className="text-body-secondary mb-0">
                Submit the form to see the result here.
              </p>
            ) : (
              <pre className="p-4">{JSON.stringify(data, null, 2)}</pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;
