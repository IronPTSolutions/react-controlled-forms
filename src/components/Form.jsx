function Form() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-7">
        <form onSubmit={handleSubmit} className="d-grid gap-3">
          <div className="form-field">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id="name" name="name" className="form-control" placeholder="Your name" />
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" name="email" className="form-control" placeholder="name@example.com" />
          </div>

          <div className="form-field">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" id="password" name="password" className="form-control" />
          </div>

          <div className="form-field">
            <label htmlFor="age" className="form-label">Age</label>
            <input type="number" id="age" name="age" className="form-control" min="0" />
          </div>

          <div className="form-field">
            <label htmlFor="country" className="form-label">Country</label>
            <select id="country" name="country" className="form-control">
              <option value="">Select a country</option>
              <option value="spain">Spain</option>
              <option value="mexico">Mexico</option>
              <option value="argentina">Argentina</option>
              <option value="colombia">Colombia</option>
            </select>
          </div>

          <fieldset className="d-grid gap-2">
            <legend className="form-label">Favorite stack</legend>
            <div className="form-field">
              <input type="radio" id="stack-frontend" name="stack" value="frontend" className="radio" />
              <label htmlFor="stack-frontend">Frontend</label>
            </div>
            <div className="form-field">
              <input type="radio" id="stack-backend" name="stack" value="backend" className="radio" />
              <label htmlFor="stack-backend">Backend</label>
            </div>
            <div className="form-field">
              <input type="radio" id="stack-fullstack" name="stack" value="fullstack" className="radio" />
              <label htmlFor="stack-fullstack">Fullstack</label>
            </div>
          </fieldset>

          <div className="form-field">
            <label htmlFor="bio" className="form-label">Bio</label>
            <textarea id="bio" name="bio" rows="3" className="form-control" placeholder="Tell us about yourself" />
          </div>

          <div className="form-field">
            <input type="checkbox" id="newsletter" name="newsletter" className="check" />
            <label htmlFor="newsletter">Subscribe to the newsletter</label>
          </div>

          <div className="form-field">
            <input type="checkbox" id="terms" name="terms" className="check" />
            <label htmlFor="terms">I accept the terms and conditions</label>
          </div>

          <div>
            <button type="submit" className="btn btn-solid theme-primary">Submit</button>
          </div>
        </form>
      </div>

      <div className="col-12 col-lg-5">
        <div className="card">
          <div className="card-header">Submitted data</div>
          <div className="card-body">
            <p className="text-body-secondary mb-0">Submit the form to see the result here.</p>
            {/* TODO: render the submitted values in this card */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Form
