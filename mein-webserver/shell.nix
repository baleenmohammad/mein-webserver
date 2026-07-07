{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  buildInputs = [
    pkgs.nodejs
    pkgs.nano
  ];

  shellHook = ''
    echo "========================================="
    echo "  Willkommen in deiner Webserver-Shell! 🚀 "
    echo "  Tippe 'node server.js' zum Starten.   "
    echo "========================================="
  '';
}
