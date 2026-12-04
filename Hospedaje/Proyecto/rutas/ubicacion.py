from flask import Blueprint, request, jsonify, render_template
import folium as fl
import requests

ubicacion = Blueprint("ubicacion", __name__)

@ubicacion.route("/")
def mostrar_ubicacion():
    return render_template("ubicacion/ubicacion.html")


@ubicacion.route("/buscar_lugares", methods=["POST"])
def buscar_lugares():

    data = request.get_json()
    lat = data["lat"]
    lon = data["lon"]

    url = f"""
    https://overpass-api.de/api/interpreter?data=
    [out:json];
    (
      node["shop"](around:3000,{lat},{lon});
    );
    out;
    """

    response = requests.get(url)
    data = response.json()

    return jsonify(data)
