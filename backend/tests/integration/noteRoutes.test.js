const request = require('supertest');
const app = require('../../server');

describe('Note Routes Integration Tests', () => {
  let token;
  let noteId;

  beforeAll(async () => {
    // Register and login a user to get a token
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'notesuser@example.com',
        password: 'password123'
      });
    token = res.body.token;
  });

  it('should create a new note', async () => {
    const res = await request(app)
      .post('/api/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test Note',
        content: 'This is a test note content'
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.title).toBe('Test Note');
    
    noteId = res.body._id; // Save for subsequent tests
  });

  it('should not allow creating a note without auth', async () => {
    const res = await request(app)
      .post('/api/notes')
      .send({
        title: 'Unauthorized Note',
        content: 'Content'
      });

    expect(res.statusCode).toEqual(401);
  });

  it('should fetch all notes for the authenticated user', async () => {
    const res = await request(app)
      .get('/api/notes')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].title).toBe('Test Note');
  });

  it('should update an existing note', async () => {
    const res = await request(app)
      .put(`/api/notes/${noteId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Updated Note',
        content: 'Updated content'
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body.title).toBe('Updated Note');
  });

  it('should delete an existing note', async () => {
    const res = await request(app)
      .delete(`/api/notes/${noteId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toBe('Note removed');
  });
});
