from flask import Blueprint, render_template

practicas = Blueprint("practicas", __name__)

@practicas.route("/")
def mostrar_practicas():
    return render_template("practicas/practicas.html")
