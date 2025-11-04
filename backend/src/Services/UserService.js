import bcrypt from "bcrypt";
import {CredencialesInvalidas} from "../Excepciones/LogginExceptions.js";
import jwt from "jsonwebtoken";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async register(userData) {
    const passwordHash = await bcrypt.hashSync(userData.password, 10);

    const fullUserData = {...userData, password: passwordHash};

    return await this.userRepository.save(fullUserData);
  }

  async login(email, password) {
    const user = await this.userRepository.findByEmail(email);

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) throw new CredencialesInvalidas("Email o password incorrecto...");

    const token = jwt.sign(
        {id: user._id, tipo: user.tipo},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );

    return {token, user};
  }

  verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  }

  async listUsers() {
    return await this.userRepository.findAll();
  }

  async findUser(id) {
    return await this.userRepository.getById(id);
  }
}