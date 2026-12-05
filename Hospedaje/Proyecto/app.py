from flask import Flask, request, render_template, redirect, url_for, session, flash
from flask_bcrypt import Bcrypt
from pymongo import MongoClient
import folium as fl
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from itsdangerous import URLSafeTimedSerializer as Serializer
from folium.plugins import FloatImage
from flask import Flask
from datetime import datetime
from rutas.ubicacion import ubicacion
from rutas.practicas import practicas
from bson.objectid import ObjectId
import re

#LOGIN Y REGISTRO
app = Flask(__name__)
bcrypt = Bcrypt(app)

# Clave secreta para sesiones
app.secret_key = "advpjsh"

## Registrar el blueprint de ubicación


#INDEX

# Configuración de MongoDB Atlas
client = MongoClient("mongodb+srv://ghostliix:26312123@cluster.em9w7ri.mongodb.net/?appName=Cluster")
db = client['hospedaje'] #Nombre de tu base de datos aquí
collection = db['usuarios'] #Nombre de tu colección aquí


# Configuración de SendGrid
SENDGRID_API_KEY = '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' 

# Serializador para crear y verificar tokens
serializer = Serializer(app.secret_key, salt='password-reset-salt')

# Función para enviar correos
def enviar_email(destinatario, asunto, cuerpo):
    mensaje = Mail(
        from_email='lia.mtz.12980@gmail.com',  # Cambia esto por tu correo
        to_emails=destinatario,
        subject=asunto,
        html_content=cuerpo
    )
    try:
        sg = SendGridAPIClient(SENDGRID_API_KEY)  # Usa tu clave API de SendGrid directamente
        response = sg.send(mensaje)
        print(f"Correo enviado con éxito! Status code: {response.status_code}")
    except Exception as e:
        print(f"Error al enviar el correo: {e}")

@app.route('/')
@app.route('/seleccion')
def mostrar_seleccion():
    return render_template('seleccion/seleccion.html')
##
@app.route('/index')
def index():
    if 'usuario' not in session:
        return redirect(url_for('login'))

    user = collection.find_one({'usuario': session['usuario']})
    rol = user.get('rol', 'viajero')

    if rol == 'arrendador':
        return redirect(url_for('arrendador'))

    minimo = request.args.get('min', type=float)
    maximo = request.args.get('max', type=float)

    rango = {}
    if minimo is not None:
        rango['$gte'] = minimo
    if maximo is not None:
        rango['$lte'] = maximo
    filtro = {'precio': rango} if rango else {}

    if rango:
        verificar_logros(session['usuario'], "filtrar_presupuesto")
    verificar_logros(session['usuario'], "navegar_departamentos")

    propiedades = list(db['propiedades'].find(filtro).sort('_id', -1))
    guardados = user.get('guardados', [])
    return render_template('index.html',
                           usuario=session['usuario'],
                           propiedades=propiedades,
                           minimo=minimo, maximo=maximo,
                           guardados=guardados)
@app.route('/registro', methods=['GET', 'POST'])
def registro():
    if request.method == 'POST':
        usuario = request.form['usuario']
        email = request.form['email']
        contraseña = request.form['contraseña']
        telefono = request.form['telefono']
        fechaRegistro = datetime.now().strftime("%Y-%m-%d")
        # Verificar si el correo ya está registrado
        if collection.find_one({'email': email}):
            flash("El correo electrónico ya está registrado.")
            return redirect(url_for('registro'))

        # Hashear la contraseña
        hashed_password = bcrypt.generate_password_hash(contraseña).decode('utf-8')
        rol = request.form.get('rol') or request.args.get('rol') or 'viajero'

        # Insertar usuario en la base de datos
        collection.insert_one({
            'usuario': usuario,
            'email': email,
            'contraseña': hashed_password,
            'logros':[],
            'xp': 0,
            'nivel': 1,
            'rol': rol,
            'telefono': telefono,
            'fechaRegistro': fechaRegistro
        })
        
        session['usuario'] = usuario
        return redirect(url_for('index'))

    return render_template('registro/registrarse.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        usuario = request.form['usuario']
        contraseña = request.form['contraseña']

        # Buscar al usuario en la base de datos
        user = collection.find_one({'usuario': usuario})
        
        # Verificar si las credenciales son correctas
        if user and bcrypt.check_password_hash(user['contraseña'], contraseña):
            session['usuario'] = usuario
            verificar_logros(usuario, "primer_login")
            return redirect(url_for('index'))
        else:
            flash("Usuario o contraseña incorrectos.")
            return render_template('registro/login.html')

    return render_template('registro/login.html')


@app.route('/perfil')
def perfil():
    if 'usuario' not in session:
        return redirect(url_for('login'))
    
    usuario = session['usuario']
    user_data = collection.find_one({'usuario': usuario})
    return render_template(
        'registro/perfil.html',
        usuario=user_data['usuario'], 
        email=user_data['email'],  
        logros=user_data.get('logros', []), 
        xp=user_data.get('xp', 0),
        nivel=user_data.get('nivel', 1),
        progreso = int((user_data.get("xp", 0) % 50) * 2),
        telefono=user_data['telefono'],
        fechaRegistro=user_data['fechaRegistro']
    )

def verificar_nivel(usuario):

    user = collection.find_one({"usuario": usuario})

    xp = user.get("xp", 0)
    nivel = user.get("nivel", 1)

    while xp >= nivel * 50:
        xp -= nivel * 50
        nivel += 1

        collection.update_one(
            {"usuario": usuario},
            {
                "$set": {
                "xp": xp,
                "nivel": nivel
            }
        }
    )

def verificar_logros(usuario, accion):

    xp_ganado = 0
    logro = None

    if accion == "primer_login":
        logro = "Bienvenido a Set Line"
        xp_ganado = 5

    elif accion == "ver_modelos3d":
        logro = "Explorador de Modelos 3D"
        xp_ganado = 15

    elif accion == "usar_ubicacion":
        logro = "GPS"
        xp_ganado = 10

    elif accion == "crear_cuarto":
        logro = "Diseñador de Cuartos"
        xp_ganado = 20

    elif accion == "crear_usuario":
        logro = "Bienvenido a Set Line"
        xp_ganado = 10
    elif accion == "navegar_departamentos":
        logro = "Explorador de Departamentos"
        xp_ganado = 10
    
    elif accion == "filtrar_presupuesto":
            logro = "Filtrador de Presupuesto"
            xp_ganado = 15


    if logro:
        collection.update_one(
            {"usuario": usuario},
            {
                "$addToSet": {"logros": logro},
                "$inc": {"xp": xp_ganado}
            }
        )

        verificar_nivel(usuario)
        
@app.route('/recuperar_contraseña', methods=['GET', 'POST'])
def recuperar_contraseña():
    if request.method == 'POST':
        email = request.form['email']
        usuario = collection.find_one({'email': email})

        if usuario:
            token = serializer.dumps(email, salt='password-reset-salt')
            enlace = url_for('restablecer_contraseña', token=token, _external=True)
            asunto = "Recuperación de contraseña"
            cuerpo = f"""
            <p>Hola, hemos recibido una solicitud para restablecer tu contraseña.</p>
            <p>Si no has solicitado este cambio, ignora este mensaje.</p>
            <p>Para restablecer tu contraseña, haz clic en el siguiente enlace:</p>
            <a href="{enlace}">Restablecer contraseña</a>
            """
            enviar_email(email, asunto, cuerpo)
            flash("Te hemos enviado un correo para recuperar tu contraseña.", "success")
        else:
            flash("El correo electrónico no está registrado.", "error")

    return render_template('registro/recuperar_contraseña.html')

@app.route('/restablecer_contraseña/<token>', methods=['GET', 'POST'])
def restablecer_contraseña(token):
    try:
        email = serializer.loads(token, salt='password-reset-salt', max_age=3600)
    except:
        flash("El enlace de restablecimiento ha caducado o es inválido.", "error")
        return redirect(url_for('recuperar_contraseña'))

    if request.method == 'POST':
        nueva_contraseña = request.form['nueva_contraseña']
        hashed_password = bcrypt.generate_password_hash(nueva_contraseña).decode('utf-8')
        collection.update_one({'email': email}, {'$set': {'contraseña': hashed_password}})
        flash("Tu contraseña ha sido restablecida con éxito.", "success")
        return redirect(url_for('login'))

    return render_template('registro/restablecer_contraseña.html')

@app.route('/logout')
def logout():
    session.pop('usuario', None)
    return render_template('seleccion/seleccion.html')

@app.route('/ubicacion')
def mostrar_ubicacion():
    if 'usuario' in session:
        verificar_logros(session['usuario'], "usar_ubicacion")
        verificar_logros(session['usuario'], "ver_capas")
    return render_template('ubicacion/ubicacion.html')

@app.route('/modelos3d')
def mostrar_modelos3d():
    if 'usuario' not in session:
        return redirect(url_for('login'))

    verificar_logros(session['usuario'], "ver_modelos3d")

    modelos3d = list(db['modelos3d'].find())
    calificaciones = {
        str(c['modelos3d_id']): c
        for c in db['calificaciones'].find({'usuario': session['usuario']})
    }

    return render_template('modelos3d/modelos3d.html', modelos3d=modelos3d, calificaciones=calificaciones)
import re

@app.route('/guardar_cuarto', methods=['POST'])
def guardar_cuarto():
    if 'usuario' not in session:
        return {'ok': False}, 401

    datos = request.get_json(silent=True) or {}
    limpios = []
    for m in datos.get('muebles', [])[:100]:
        nombre = str(m.get('modelo', ''))
        if not re.fullmatch(r'[a-z0-9_]+', nombre):
            continue
        limpios.append({
            'modelo': nombre,
            'x': float(m.get('x', 0)),
            'y': float(m.get('y', 0)),
            'z': float(m.get('z', 0)),
            'rot': float(m.get('rot', 0))
        })

    collection.update_one(
        {'usuario': session['usuario']},
        {'$set': {'cuarto': limpios}}
    )
    return {'ok': True}
@app.route('/guardar_propiedad/<id>', methods=['POST'])
def guardar_propiedad(id):
    if 'usuario' not in session:
        return {'ok': False}, 401
    try:
        oid = ObjectId(id)
    except Exception:
        return {'ok': False}, 400
    if not db['propiedades'].find_one({'_id': oid}):
        return {'ok': False}, 404

    user = collection.find_one({'usuario': session['usuario']})
    if id in user.get('guardados', []):
        collection.update_one({'usuario': session['usuario']},
                              {'$pull': {'guardados': id}})
        return {'ok': True, 'guardado': False}

    collection.update_one({'usuario': session['usuario']},
                          {'$addToSet': {'guardados': id}})
    return {'ok': True, 'guardado': True}

@app.route('/guardados')
def mostrar_guardados():
    if 'usuario' not in session:
        return redirect(url_for('login'))
    user = collection.find_one({'usuario': session['usuario']})
    ids = []
    for i in user.get('guardados', []):
        try:
            ids.append(ObjectId(i))
        except Exception:
            pass
    propiedades = list(db['propiedades'].find({'_id': {'$in': ids}}))
    return render_template('guardados/guardados.html', propiedades=propiedades)
@app.route('/cargar_cuarto')
def cargar_cuarto():
    if 'usuario' not in session:
        return {'muebles': []}, 401
    user = collection.find_one({'usuario': session['usuario']})
    return {'muebles': user.get('cuarto', [])}


@app.route('/cuarto')
def mostrar_cuarto():
    if 'usuario' not in session:
        return redirect(url_for('login'))
    return render_template('cuarto/cuarto.html')

##Arrendador
def es_arrendador():
    if 'usuario' not in session:
        return False
    user = collection.find_one({'usuario': session['usuario']})
    return bool(user) and user.get('rol') == 'arrendador'

@app.route('/arrendador')
def arrendador():
    if 'usuario' not in session:
        return redirect(url_for('login'))
    if not es_arrendador():
        return redirect(url_for('index'))

    user = collection.find_one({'usuario': session['usuario']})
    propiedades = list(db['propiedades'].find({'arrendador': session['usuario']}))
    return render_template('arrendador/arrendador.html',
                           usuario=user, propiedades=propiedades)

@app.route('/publicar_propiedad', methods=['POST'])
def publicar_propiedad():
    if not es_arrendador():
        return redirect(url_for('login'))

    try:
        precio = float(request.form['precio'])
    except ValueError:
        flash("El precio debe ser un número.")
        return redirect(url_for('arrendador'))

    db['propiedades'].insert_one({
        'arrendador': session['usuario'],
        'titulo': request.form['titulo'],
        'tipo': request.form['tipo'],
        'precio': precio,
        'zona': request.form['zona'],
        'descripcion': request.form['descripcion'],
        'imagen': request.form.get('imagen', ''),
        'fecha': datetime.now().strftime("%Y-%m-%d")
    })
    return redirect(url_for('arrendador'))

@app.route('/eliminar_propiedad/<id>', methods=['POST'])
def eliminar_propiedad(id):
    if not es_arrendador():
        return redirect(url_for('login'))

    # Solo borra si la propiedad es suya
    db['propiedades'].delete_one({
        '_id': ObjectId(id),
        'arrendador': session['usuario']
    })
    return redirect(url_for('arrendador'))
if __name__ == '__main__':
    app.run(debug=True)