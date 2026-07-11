const authMiddleware = require('../../middleware/authMiddleware');
const jwt = require('jsonwebtoken');

describe('authMiddleware Unit Tests', () => {
  it('should call next() if valid token is provided', () => {
    const req = {
      header: jest.fn().mockReturnValue('Bearer validtoken')
    };
    const res = {};
    const next = jest.fn();

    jest.spyOn(jwt, 'verify').mockReturnValue({ userId: '12345' });

    authMiddleware(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith('validtoken', process.env.JWT_SECRET || 'secret');
    expect(req.user).toBe('12345');
    expect(next).toHaveBeenCalled();
  });

  it('should return 401 if no token is provided', () => {
    const req = {
      header: jest.fn().mockReturnValue(null)
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'No token, authorization denied' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 if token is invalid', () => {
    const req = {
      header: jest.fn().mockReturnValue('Bearer invalidtoken')
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    const next = jest.fn();

    jest.spyOn(jwt, 'verify').mockImplementation(() => {
      throw new Error('Invalid token');
    });

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Token is not valid' });
    expect(next).not.toHaveBeenCalled();
  });
});
