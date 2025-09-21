import style from './app.module.css';
import { useState } from 'react';

export const App = () => {
	const [operand1, setOperand1] = useState('');
	const [operand2, setOperand2] = useState('');
	const [operator, setOperator] = useState('');
	const [resullt, setResult] = useState('')
	const NUMS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];


	return (
		<div className={style.calculator}>
			<h1 className={style.calculatorTitle}>Калькулятор</h1>
			<form className={style.calculatorForm}>
				<div className={`${style.calculatorDisplay} ${resullt !== '' ? style.textResult : ''}`} >
					{resullt === '' ? operand1 + operator + operand2 || '0' : resullt}
				</div>
				<div className={style.calculatorRow}>
					<button
						className={`${style.calculatorButton} ${style.clear}`}
						type='button'
						onClick={() => {
							(setOperand1(''),
							setOperand2(''),
							setOperator(''),
							setResult(''));
						}}
					>
						{' '}
						C{' '}
					</button>
					<button

						className={`${style.calculatorButton} ${style.operator}`}
						type='button'
						onClick={() => {
							if (resullt !== '') {
								setOperand1(resullt)
								setOperand2('')
								setResult('')
							}
							setOperator('+');

						}}
					>
						{' '}
						+{' '}
					</button>
					<button
						className={`${style.calculatorButton} ${style.operator}`}
						type='button'
						onClick={() => {
								if (resullt !== '') {
								setOperand1(resullt)
								setOperand2('')
								setResult('')
							}
							setOperator('-');
						}}
					>
						{' '}
						-{' '}
					</button>
					<button
						className={`${style.calculatorButton} ${style.result}`}
						type='button'
						onClick={() => {
							operator !== '' && operator === '+' ? setResult(Number(operand1) + Number(operand2)) : setResult(Number(operand1) - Number(operand2))
						}}
					>
						{' '}
						={' '}
					</button>
				</div>
				<div className={style.calculatorRow}>
					{NUMS.map((number) => (
						<button
							className={`${style.calculatorButton} ${style.number}`}
							key={number}
							type='button'
							onClick={() => {
								if (operator === '') {
									setOperand1(
										(previousValue) => previousValue + number,
									);
								} else {
									setOperand2(
										(previousValue) => previousValue + number,
									);
								}
							}}
						>
							{number}
						</button>
					))}
				</div>
			</form>
		</div>
	);
};
