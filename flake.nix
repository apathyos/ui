{
    description = "Collection of reusable components for apathyos desktop environment";

    inputs = {
        nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

        astal = {
            url = "github:Aylur/astal";
            inputs.nixpkgs.follows = "nixpkgs";
        };

        ags = {
            url = "github:Aylur/ags";
            inputs.astal.follows = "astal";
            inputs.nixpkgs.follows = "nixpkgs";
        };
    };

    outputs =
        {
            self,
            nixpkgs,
            ags,
            ...
        }:
        let
            system = "x86_64-linux";
            pkgs = nixpkgs.legacyPackages.${system};

            astalPackages = with ags.packages.${system}; [
                io
                astal4
            ];

            runtimePackages = astalPackages ++ [
                pkgs.gjs
            ];

            agsCli = ags.packages.${system}.default;

            agsDev = agsCli.override {
                extraPackages = runtimePackages;
            };
        in
        {
            devShells.${system}.default = pkgs.mkShell {
                packages = [
                    agsDev
                    pkgs.nodejs
                ];
            };
        };
}
