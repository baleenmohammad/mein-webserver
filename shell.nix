{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  buildInputs = [
    pkgs.nodejs
    pkgs.nano
  ];

  shellHook = ''
    echo "========================================="
    echo "  Willkommen zurück in der Webserver-Shell! 🚀 "
    echo "  Tippe 'node server.js' zum Starten.   "
    echo "========================================="
  '';
}
