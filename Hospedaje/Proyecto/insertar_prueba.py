from pymongo import MongoClient
from datetime import datetime

# 🔹 CAMBIA ESTO a tu usuario y contraseña de MongoDB Atlas
USUARIO = "ghostliix"
CONTRASEÑA = "26312123"  # tu contraseña real, sin < >
CLUSTER = "cluster.em9w7ri.mongodb.net"
BASE_DATOS = "simuchef"  # nombre de tu base de datos

# URI de conexión
uri = f"mongodb+srv://ghostliix:26312123@Cluster/simuchef?retryWrites=true&w=majority"

# Conexión al cluster
client = MongoClient("mongodb+srv://ghostliix:26312123@cluster.em9w7ri.mongodb.net/?appName=Cluster")

# Seleccionar la base de datos y la colección
db = client["simuchef"]
usuarios = db["usuarios"]

# Documento de prueba
usuario_prueba = {
    "usuario": "usuario_test",
    "email": "test@example.com",
    "password": "123456",
    "fecha_registro": datetime.now(),
    "activo": True
}

# Insertar documento
resultado = usuarios.insert_one(usuario_prueba)

print("✅ Documento insertado con _id:", resultado.inserted_id)
