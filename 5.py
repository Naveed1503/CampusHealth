import os
# Suppress oneDNN optimization logs
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

import tensorflow as tf
from tensorflow.keras import datasets, layers, models
import matplotlib.pyplot as plt

# Load CIFAR-10 dataset (auto-downloads if not present)
(x_train, y_train), (x_test, y_test) = datasets.cifar10.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0   # Normalize

# Define CNN model builder
def build_cnn(optimizer='adam', filters=32, kernel_size=3, dense_units=128):
    model = models.Sequential([
        layers.Conv2D(filters, (kernel_size, kernel_size), activation='relu', input_shape=(32, 32, 3)),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(filters*2, (kernel_size, kernel_size), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Flatten(),
        layers.Dense(dense_units, activation='relu'),
        layers.Dense(10, activation='softmax')
    ])
    model.compile(optimizer=optimizer,
                  loss='sparse_categorical_crossentropy',
                  metrics=['accuracy'])
    return model

# Different hyperparameter settings
hyperparams = [
    ('adam', 32, 128),
    ('sgd', 32, 128),
    ('adam', 64, 256),
    ('rmsprop', 32, 128)
]

histories = {}
for opt, f, d in hyperparams:
    print(f"\n🚀 Training with optimizer={opt}, filters={f}, dense={d}")
    model = build_cnn(optimizer=opt, filters=f, dense_units=d)
    history = model.fit(
        x_train, y_train,
        epochs=5, batch_size=64,
        validation_data=(x_test, y_test),
        verbose=1
    )
    histories[(opt, f, d)] = history
    
    # Print final test accuracy for quick comparison
    test_loss, test_acc = model.evaluate(x_test, y_test, verbose=0)
    print(f"✅ Final Test Accuracy with {opt}, filters={f}, dense={d}: {test_acc:.4f}")

# Plot validation accuracy curves
plt.figure(figsize=(10,6))
for params, hist in histories.items():
    plt.plot(hist.history['val_accuracy'], label=f"{params}")
plt.title("Validation Accuracy with Different Hyperparameters")
plt.xlabel("Epochs")
plt.ylabel("Validation Accuracy")
plt.legend()
plt.show()
