import React from "react";
import SvgIcon, { type SvgImageListTypes } from "../../SvgIcon/SvgIcon";
import styles from "./SwatchButton.module.css";

type SwatchButtonsProps = {
  icon: SvgImageListTypes;
  label: string;
  /** Replaces the label on phones, where the swatches stack as rows */
  mobileLabel?: string;
  onClick: () => void;
  labelAlignment?: "left" | "right";
  closerToWhite: boolean;
  disabled?: boolean;
};

const SwatchButton: React.FC<SwatchButtonsProps> = ({
  icon,
  label,
  mobileLabel,
  onClick,
  labelAlignment = "right",
  closerToWhite,
  disabled,
}) => {
  return (
    <button
      className={`${styles.swatchButton} ${labelAlignment === "left" && styles.leftAlignedLabel} ${closerToWhite ? styles.closerToWhite : styles.closerToBlack}`}
      onClick={onClick}
      disabled={disabled}
    >
      <SvgIcon name={icon} />
      <p className={styles.textLabel}>
        <span className={mobileLabel ? styles.desktopLabel : undefined}>
          {label}
        </span>
        {mobileLabel ? (
          <span className={styles.mobileLabel}>{mobileLabel}</span>
        ) : null}
      </p>
    </button>
  );
};

export default SwatchButton;
