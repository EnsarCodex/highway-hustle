import numpy as np
def aces(x):
    x=x*.62
    return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)
