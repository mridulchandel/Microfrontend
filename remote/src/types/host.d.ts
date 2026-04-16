// src/types/host.d.ts
declare module "host/Button" {
    interface ButtonProps {
        label: string;
        onClick?: () => void;
    }

    const Button: React.ComponentType<ButtonProps>;
    export default Button;
}
