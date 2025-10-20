const sequelize = require("../configuracion/database");
const Usuarios = require("../modelos/model-users");
const RefreshToken = require("../modelos/model-refreshtoken");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const CreateUsuario = async (req, res) => {
  const { username, password } = req.body;

  try {
    const existingUser = await Usuarios.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }
    if (password.lenght < 5) {
      return res
        .status(400)
        .json({ message: "La contraseña debe tener minimo 5 letras/numeros" });
    }

    const HashedPassword = await bcrypt.hash(password, 10);
    const newUser = Usuarios.create({
      username,
      password: HashedPassword,
    });

    res
      .status(200)
      .json({ message: `el usuario ${username} fue creado con exito.` });
  } catch (error) {
    res.status(500).json({ message: "Error al registrar el usuario", error });
  }
};

const Loginn = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await Usuarios.findOne({ where: { username } });

    if (!user) {
      return res.status(400).json({
        success: false, // Indica que el inicio de sesión falló
        message: "El nombre de usuario no existe",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "La contraseña es incorrecta",
      });
    }

    const payload = {
      username,
    };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const refreshToken = jwt.sign(
      { username, id: user.id_user },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Guarda el refreshToken en la base de datos
    await RefreshToken.create({
      userId: user.id_user,
      token: refreshToken,
    });

    res.status(200).json({
      success: true,
      message: "Signup success fully",
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    console.error("Error en LoginUsuario:", error); // Log del error para depuración
    res.status(500).json({
      success: false,
      message: "Error inesperado en el servidor",
      errorCode: "SERVER_ERROR",
    });
  }
};

const refreshTok = async (req, res) => {
  try {
    const refreshToken = req.cookies["refreshToken"];

    if (!refreshToken) {
      return res
        .status(401)
        .json({ success: false, message: "No hay refresh token" });
    }

    // Buscar el token en la base de datos
    const storedToken = await RefreshToken.findOne({
      where: { token: refreshToken },
    });

    if (!storedToken) {
      return res
        .status(403)
        .json({ success: false, message: "Refresh token inválido" });
    }

    // Verificar el token
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

    const newAccessToken = jwt.sign(
      { username: decoded.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    // Generar un nuevo refreshToken y actualizar en la DB
    const newRefreshToken = jwt.sign(
      { username: decoded.username, id: decoded.id },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );
    await RefreshToken.update(
      { token: newRefreshToken },
      { where: { userId: decoded.id } }
    );

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
      message: "Sesion restaurada",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "No se pudo refrescar el token",
    });
  }
};

const Logout = async (req, res) => {
  try {
    const refreshToken = req.cookies["refreshToken"];

    if (refreshToken) {
      await RefreshToken.destroy({ where: { token: refreshToken } });
    }

    res
      .status(200)
      .json({ success: true, message: "Cierre de sesión exitoso" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error en logout" });
  }
};

module.exports = { CreateUsuario, Logout, Loginn, refreshTok };
