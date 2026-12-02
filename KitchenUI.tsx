import React, { useState } from 'react';
import { ChefHat, Clock, Plus } from 'lucide-react';
import { CookwareType, Ingredient, IngredientId, PendingDelivery, Recipe } from './types';
import { Language, tr } from './i18n';

// Presentation only: both cooking entry points share the same four color states.
export const cookingTone = (hasIngredients: boolean, hasOrder: boolean) =>
  hasOrder ? (hasIngredients ? 'ordered' : 'ordered-missing') : (hasIngredients ? 'ready' : 'missing');

export function DishArtwork({ icon, image }: { icon: string; image?: string }) {
  if (image) return <span className="dish-artwork dish-artwork-image" aria-hidden="true"><img src={image} alt="" /></span>;
  const [main, ...extras] = Array.from(icon);
  return <span className="dish-artwork" aria-hidden="true"><span>{main}</span>
    {extras.length > 0 && <span className="dish-garnish">{extras.join('')}</span>}
  </span>;
}

export function IngredientArtwork({ ingredient }: { ingredient: Ingredient }) {
  return ingredient.image
    ? <img className="ingredient-artwork" src={ingredient.image} alt="" />
    : <span className="ingredient-artwork" aria-hidden="true">{ingredient.icon}</span>;
}

export function CookwareArtwork({ cookware, compact = false }: { cookware: CookwareType; compact?: boolean }) {
  return <span className={`station-cookware-art ${compact ? 'is-compact' : ''}`} role="img" aria-label={cookware.name} title={cookware.name} tabIndex={0}>
    <img src={cookware.visualAsset} alt="" />
    <span className="cookware-hover-name">{cookware.name}</span>
  </span>;
}

export function CookButton({ hasIngredients, hasOrder, disabled, onClick, title, label, language = 'zh' }: {
  hasIngredients: boolean; hasOrder: boolean; disabled: boolean;
  onClick: () => void; title?: string; label?: string; language?: Language;
}) {
  return <button type="button" className={`cook-button cook-${cookingTone(hasIngredients, hasOrder)}`}
    disabled={disabled} onClick={onClick} title={title}>
    <ChefHat aria-hidden="true" /><span>{label ?? tr('烹饪', language)}</span>
  </button>;
}

export function DeliveryClock({ deliveries, duration, language = 'zh' }: { deliveries: PendingDelivery[]; duration: number; language?: Language }) {
  const next = deliveries.reduce<PendingDelivery | undefined>((first, item) =>
    !first || item.timeLeft < first.timeLeft ? item : first, undefined);
  if (!next) return <span className="supply-add" aria-hidden="true"><Plus /></span>;
  const progress = Math.max(0, Math.min(1, (duration - next.timeLeft) / duration));
  const nextProgress = Math.min(1, progress + 1 / duration);
  return <span className="delivery-clock" role="img"
    aria-label={language === 'en' ? `${deliveries.length} deliveries, next arrives in ${next.timeLeft} seconds` : `配送中 ${deliveries.length} 件，下一件 ${next.timeLeft} 秒后到货`}>
    <svg key={`${next.id}-${next.timeLeft}`} viewBox="0 0 40 40" aria-hidden="true" style={{
      '--clock-offset-end': 100 - nextProgress * 100,
      '--clock-angle-start': `${progress * 360}deg`,
      '--clock-angle-end': `${nextProgress * 360}deg`,
    } as React.CSSProperties}>
      <circle className="clock-face" cx="20" cy="20" r="17" />
      <circle className="clock-progress" cx="20" cy="20" r="17" pathLength="100"
        strokeDasharray="100" strokeDashoffset={100 - progress * 100} transform="rotate(-90 20 20)" />
      <path className="clock-hand" d="M20 20V8" />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
    <span className="delivery-count">×{deliveries.length}</span>
  </span>;
}

export function StockShelf({ ingredient, count, disabled, onSell, language = 'zh' }: {
  ingredient: Ingredient; count: number; disabled: boolean; onSell: () => void; language?: Language;
}) {
  return <button type="button" className="stock-shelf"
    onClick={onSell} disabled={disabled || count === 0}
    aria-label={language === 'en' ? `${ingredient.name}, stock ${count}. Click to sell one for half price.` : `${ingredient.name} 库存 ${count}，点击半价卖出一件`} title={language === 'en' ? `${ingredient.name} ×${count} · Click to sell one for half price` : `${ingredient.name} ×${count} · 点击半价卖出一件`}>
    <span className="stock-count">×{count}</span>
    <span className="stock-slots" aria-hidden="true">
      {Array.from({ length: 5 }, (_, slot) => {
        const quantity = slot < 4 ? Number(count > slot) : Math.max(0, count - 4);
        return <span key={slot} className={`stock-slot ${quantity > 1 ? 'stock-stack' : ''}`}>
          {Array.from({ length: quantity }, (_, index) => <span key={index} className="stock-item"><IngredientArtwork ingredient={ingredient} /></span>)}
        </span>;
      })}
    </span>
  </button>;
}

export function RecipeCard({ recipe, inventory, ingredientCatalog, hasOrder, paused, stationAvailable, stationName, requiredStationName, onCook, onInspect, language = 'zh' }: {
  recipe: Recipe; inventory: Record<IngredientId, number>; ingredientCatalog: Partial<Record<IngredientId, Ingredient>>; hasOrder: boolean; paused: boolean;
  stationAvailable: boolean; stationName?: string; requiredStationName?: string; onCook: () => void; onInspect: () => void; language?: Language;
}) {
  const [flipped, setFlipped] = useState(false);
  const enough = Object.entries(recipe.ingredients).every(([id, count]) => inventory[id as IngredientId] >= (count || 0));
  return <article className={`recipe-card ${flipped ? 'is-flipped' : ''}`} data-recipe={recipe.id}>
    <button type="button" className="recipe-flip" onClick={() => {
      setFlipped(value => !value);
      onInspect();
    }}
      aria-label={language === 'en' ? `${recipe.name}: ${flipped ? 'Show front' : 'View ingredients and cooking time'}` : `${recipe.name}：${flipped ? '返回正面' : '查看食材和烹饪时间'}`} aria-pressed={flipped}
      title={tr('点击翻面', language)} disabled={paused}>
      <span className="recipe-turn">
        <span className="recipe-face recipe-front" aria-hidden={flipped}>
          <span className="dish-picture"><DishArtwork icon={recipe.icon} image={recipe.image} /></span>
          <span className="dish-name">{recipe.name}</span>
          <span className="dish-price">${recipe.salePrice}</span>
        </span>
        <span className="recipe-face recipe-back" aria-hidden={!flipped}>
          <span className="recipe-ingredients">
            {Object.entries(recipe.ingredients).map(([id, count]) => <span key={id}
              className={`recipe-ingredient ${inventory[id as IngredientId] < (count || 0) ? 'ingredient-missing' : ''}`}
              title={`${ingredientCatalog[id as IngredientId]?.name ?? id} ×${count}`}>
              {ingredientCatalog[id as IngredientId]
                ? <IngredientArtwork ingredient={ingredientCatalog[id as IngredientId]!} />
                : <span>❔</span>}
              <small>×{count}</small>
            </span>)}
          </span>
          <span className="recipe-time"><Clock aria-hidden="true" />{recipe.cookingTime}{language === 'en' ? 's' : '秒'}</span>
          {requiredStationName && <span className="recipe-station">{language === 'en' ? 'Equipment: ' : '设备：'}{requiredStationName}</span>}
        </span>
      </span>
    </button>
    <CookButton hasIngredients={enough} hasOrder={hasOrder} disabled={paused || !stationAvailable} language={language}
      onClick={onCook} title={paused ? tr('游戏已暂停', language) : !enough ? tr('食材不足，点击查看缺少的食材', language) : !stationAvailable ? `${tr('没有可用的', language)}${stationName ?? tr('灶台', language)}` : hasOrder ? tr('有订单需要这道菜', language) : tr('开始烹饪', language)} />
  </article>;
}
