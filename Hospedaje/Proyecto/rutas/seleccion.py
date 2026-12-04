from flask import Blueprint, render_template

seleccion = Blueprint("seleccion", __name__)

@seleccion.route('/')
def seleccion():
    return render_template('seleccion.html')
##